import type { AppDispatch } from "@/redux/conFigstore";
import {
  getMonthlySalesAPI,
  selectMonthlySales,
  selectStatisticalError,
  selectStatisticalLoading
} from "@/redux/statisticalReducer/statisticalReducer";
import type { ApexOptions } from "apexcharts";
import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { MdOutlineReadMore } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";

export default function MonthlySalesChart() {
  const dispatch = useDispatch<AppDispatch>();
  const monthlySales = useSelector(selectMonthlySales);
  const loading = useSelector(selectStatisticalLoading);
  const error = useSelector(selectStatisticalError);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch(getMonthlySalesAPI(selectedYear));
  }, [dispatch, selectedYear]);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const prepareChartData = () => {
    if (!monthlySales || monthlySales.length === 0) {
      return Array(12).fill(0);
    }

    const salesMap = new Map<number, number>();
    monthlySales.forEach(item => {
      salesMap.set(item.month, item.revenue);
    });

    return Array.from({ length: 12 }, (_, i) => i + 1).map(month => {
      return salesMap.get(month) || 0;
    });
  };

  const options: ApexOptions = {
    colors: ["#465fff"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 180,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "39%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 4,
      colors: ["transparent"],
    },
    xaxis: {
      categories: [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => `$${value.toLocaleString()}`
      }
    },
    tooltip: {
      x: {
        show: false,
      },
      y: {
        formatter: (value) => formatCurrency(value)
      },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit",
    },
    grid: {
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    fill: {
      opacity: 1,
    },
  };

  const series = [
    {
      name: "Sales",
      data: prepareChartData(),
    },
  ];

  if (loading) return (
    <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-white/[0.03]">
      Loading monthly sales data...
    </div>
  );

  if (error) return (
    <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-red-500 dark:border-gray-800 dark:bg-white/[0.03]">
      Error: {error}
    </div>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Monthly Sales
          </h3>
          <div className="mt-1 flex items-center gap-2">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800"
            >
              {[2022, 2023, 2024, 2025].map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="relative inline-block">
          <button
            className="dropdown-toggle"
            onClick={toggleDropdown}
            aria-label="More options"
          >
            <MdOutlineReadMore className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 size-6" />
          </button>
          <Dropdown
            isOpen={isOpen}
            onClose={closeDropdown}
            className="w-40 p-2"
          >
            <DropdownItem
              onItemClick={closeDropdown}
              className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
            >
              View Details
            </DropdownItem>
            <DropdownItem
              onItemClick={closeDropdown}
              className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
            >
              Export Data
            </DropdownItem>
          </Dropdown>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="-ml-5 min-w-[650px] xl:min-w-full pl-2">
          <Chart
            options={options}
            series={series}
            type="bar"
            height={180}
          />
        </div>
      </div>

      <div className="mt-2 pb-3 text-center text-sm text-gray-500 dark:text-gray-400">
        {selectedYear} Monthly Sales Overview
      </div>
    </div>
  );
}