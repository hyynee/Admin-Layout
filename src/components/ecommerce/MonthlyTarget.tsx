import type { AppDispatch } from "@/redux/conFigstore";
import { getMonthlyRevenueAPI, selectMonthlyRevenue, selectStatisticalError, selectStatisticalLoading } from "@/redux/statisticalReducer/statisticalReducer";
import type { ApexOptions } from "apexcharts";
import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { GiArmoredBoomerang } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";

export default function MonthlyTarget() {
    const dispatch = useDispatch<AppDispatch>();
    const monthlyRevenue = useSelector(selectMonthlyRevenue);
    const loading = useSelector(selectStatisticalLoading);
    const error = useSelector(selectStatisticalError);
    const [target] = useState(20000);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const today = new Date();
        dispatch(getMonthlyRevenueAPI(today.getFullYear(), today.getMonth() + 1));
    }, [dispatch]);

    const toggleDropdown = () => setIsOpen(!isOpen);
    const closeDropdown = () => setIsOpen(false);

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (error) return <div className="text-center py-10 text-red-500">Error: {error}</div>;
    if (!monthlyRevenue) return <div className="text-center py-10">No data available</div>;

    const progress = (monthlyRevenue.current_revenue / target) * 100;
    const series = [progress];
    const isPositiveGrowth = monthlyRevenue.growth_rate >= 0;

    // Định dạng số tiền với dấu phân cách
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'decimal',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const options: ApexOptions = {
        colors: ["#465FFF"],
        chart: {
            fontFamily: "Outfit, sans-serif",
            type: "radialBar",
            height: 330,
            sparkline: {
                enabled: true,
            },
        },
        plotOptions: {
            radialBar: {
                startAngle: -85,
                endAngle: 85,
                hollow: {
                    size: "80%",
                },
                track: {
                    background: "#E4E7EC",
                    strokeWidth: "100%",
                    margin: 5,
                },
                dataLabels: {
                    name: {
                        show: false,
                    },
                    value: {
                        fontSize: "36px",
                        fontWeight: "600",
                        offsetY: -40,
                        color: "#1D2939",
                        formatter: function (val) {
                            return Math.round(val) + "%"; // Làm tròn phần trăm
                        },
                    },
                },
            },
        },
        fill: {
            type: "solid",
            colors: ["#465FFF"],
        },
        stroke: {
            lineCap: "round",
        },
        labels: ["Progress"],
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="px-5 pt-5 bg-white shadow-default rounded-2xl pb-11 dark:bg-gray-900 sm:px-6 sm:pt-6">
                <div className="flex justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                            Monthly Target
                        </h3>
                        <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
                            Target you've set for each month
                        </p>
                    </div>
                    <div className="relative inline-block">
                        <button className="dropdown-toggle" onClick={toggleDropdown}>
                            <GiArmoredBoomerang className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 size-6" />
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
                                View More
                            </DropdownItem>
                            <DropdownItem
                                onItemClick={closeDropdown}
                                className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                            >
                                Delete
                            </DropdownItem>
                        </Dropdown>
                    </div>
                </div>
                <div className="relative ">
                    <div className="max-h-[330px]" id="chartDarkStyle">
                        <Chart
                            options={options}
                            series={series}
                            type="radialBar"
                            height={330}
                        />
                    </div>

                    <span className={`absolute left-1/2 top-full -translate-x-1/2 -translate-y-[95%] rounded-full px-3 py-1 text-xs font-medium ${isPositiveGrowth
                        ? 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500'
                        : 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
                        }`}>
                        {isPositiveGrowth ? '+' : ''}{monthlyRevenue.growth_rate.toFixed(0)}%
                    </span>
                </div>
                <p className="mx-auto mt-10 w-full max-w-[380px] text-center text-sm text-gray-500 sm:text-base">
                    You earned ${formatCurrency(monthlyRevenue.current_revenue)} this month,
                    it's {isPositiveGrowth ? 'higher' : 'lower'} than last month.
                    {isPositiveGrowth ? ' Keep up your good work!' : ' Try harder next month!'}
                </p>
            </div>

            <div className="flex items-center justify-center gap-5 px-6 py-3.5 sm:gap-8 sm:py-5">
                <div>
                    <p className="mb-1 text-center text-gray-500 text-theme-xs dark:text-gray-400 sm:text-sm">
                        Target
                    </p>
                    <p className="text-base font-semibold text-gray-800 dark:text-white/90 sm:text-lg">
                        ${formatCurrency(target)}
                    </p>
                </div>

                <div className="w-px bg-gray-200 h-7 dark:bg-gray-800"></div>

                <div>
                    <p className="mb-1 text-center text-gray-500 text-theme-xs dark:text-gray-400 sm:text-sm">
                        Revenue
                    </p>
                    <p className="text-base font-semibold text-gray-800 dark:text-white/90 sm:text-lg">
                        ${formatCurrency(monthlyRevenue.current_revenue)}
                    </p>
                </div>

                <div className="w-px bg-gray-200 h-7 dark:bg-gray-800"></div>

                <div>
                    <p className="mb-1 text-center text-gray-500 text-theme-xs dark:text-gray-400 sm:text-sm">
                        Progress
                    </p>
                    <p className="text-base font-semibold text-gray-800 dark:text-white/90 sm:text-lg">
                        {progress.toFixed(1)}%
                    </p>
                </div>
            </div>
        </div>
    );
}