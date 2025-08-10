import { ChevronDownIcon, GridIcon, ListIcon, PackageIcon, PieChartIcon, TableIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CiSliderHorizontal } from "react-icons/ci";
import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import SidebarWidget from "./SidebarWidget";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const navItems: NavItem[] = [
  {
    icon: <GridIcon className="w-5 h-5" />,
    name: "Dashboard",
    subItems: [{ name: "Ecommerce", path: "/", pro: false }],
  },
  {
    name: "Receipt",
    icon: <ListIcon className="w-5 h-5" />,
    subItems: [{ name: "Form Elements", path: "/form-elements", pro: false }],
  },
  {
    name: "Products",
    icon: <TableIcon className="w-5 h-5" />,
    subItems: [{ name: "Basic Tables", path: "/basic-tables", pro: false }],
  },
  {
    name: "Categories",
    icon: <PackageIcon className="w-5 h-5" />,
    subItems: [
      { name: "Category", path: "/category", pro: false },
      { name: "Brand", path: "/brand", pro: false },
    ],
  },
  {
    name: "Customer",
    icon: <PackageIcon className="w-5 h-5" />,
    subItems: [
      { name: "Customer", path: "/customer", pro: false },
    ],
  },
];

const othersItems: NavItem[] = [
  {
    icon: <PieChartIcon className="w-5 h-5" />,
    name: "Order",
    subItems: [
      { name: "Line Chart", path: "/line-chart", pro: false },
      { name: "Bar Chart", path: "/bar-chart", pro: false },
    ],
  },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  useEffect(() => {
    let submenuMatched = false;
    ["main", "others"].forEach((menuType) => {
      const items = menuType === "main" ? navItems : othersItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem) => {
            if (isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType as "main" | "others",
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });

    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (items: NavItem[], menuType: "main" | "others") => (
    <ul className="flex flex-col gap-1">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`flex items-center w-full p-3 rounded-lg transition-colors duration-200 
                ${openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                }
                ${!isExpanded && !isHovered ? "justify-center" : "justify-between"}`}
            >
              <div className="flex items-center gap-3">
                <span className={`flex items-center justify-center w-6 h-6 
                  ${openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-500 dark:text-gray-400"
                  }`}>
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="text-sm font-medium">{nav.name}</span>
                )}
              </div>
              {(isExpanded || isHovered || isMobileOpen) && nav.subItems && (
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-200 
                    ${openSubmenu?.type === menuType && openSubmenu?.index === index
                      ? "rotate-180 text-blue-600 dark:text-blue-400"
                      : "text-gray-400 dark:text-gray-500"
                    }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                className={`flex items-center p-3 rounded-lg transition-colors duration-200 
                  ${isActive(nav.path)
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                  }
                  ${!isExpanded && !isHovered ? "justify-center" : "justify-start"}`}
              >
                <span className={`flex items-center justify-center w-6 h-6 
                  ${isActive(nav.path)
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-500 dark:text-gray-400"
                  }`}>
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="ml-3 text-sm font-medium">{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="py-1 pl-9 space-y-1">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      to={subItem.path}
                      className={`flex items-center px-3 py-2 text-sm rounded-md transition-colors duration-200 
                        ${isActive(subItem.path)
                          ? "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30"
                          : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                        }`}
                    >
                      {subItem.name}
                      {(subItem.new || subItem.pro) && (
                        <span className="ml-auto flex items-center gap-1">
                          {subItem.new && (
                            <span className={`px-1.5 py-0.5 text-xs rounded 
                              ${isActive(subItem.path)
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-800/50 dark:text-blue-200"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                              }`}>
                              New
                            </span>
                          )}
                          {subItem.pro && (
                            <span className={`px-1.5 py-0.5 text-xs rounded 
                              ${isActive(subItem.path)
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-800/50 dark:text-blue-200"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                              }`}>
                              Pro
                            </span>
                          )}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`fixed top-0 left-0 z-50 flex flex-col h-screen px-4 pt-4 pb-6 transition-all duration-300 ease-in-out bg-white border-r border-gray-200 dark:bg-gray-900 dark:border-gray-800
        ${isExpanded || isMobileOpen
          ? "w-64"
          : isHovered
            ? "w-64"
            : "w-20"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`flex items-center ${!isExpanded && !isHovered ? "justify-center" : "justify-start"} mb-6`}>
        <Link to="/" className="flex items-center">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <img
                className="hidden h-8 dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
              />
              <img
                className="block h-8 dark:hidden"
                src="/images/logo/logo.svg"
                alt="Logo"
              />
            </>
          ) : (
            <img
              className="h-8"
              src="/images/logo/logo-icon.svg"
              alt="Logo"
            />
          )}
        </Link>
      </div>

      <div className="flex flex-col flex-1 overflow-y-auto">
        <nav className="flex-1">
          <div className="space-y-6">
            <div>
              <h2 className={`px-3 mb-2 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400
                ${!isExpanded && !isHovered ? "text-center" : "text-left"}`}>
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <CiSliderHorizontal className="w-5 h-5 mx-auto" />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>

            <div>
              <h2 className={`px-3 mb-2 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400
                ${!isExpanded && !isHovered ? "text-center" : "text-left"}`}>
                {isExpanded || isHovered || isMobileOpen ? (
                  "Others"
                ) : (
                  <CiSliderHorizontal className="w-5 h-5 mx-auto" />
                )}
              </h2>
              {renderMenuItems(othersItems, "others")}
            </div>
          </div>
        </nav>

        {(isExpanded || isHovered || isMobileOpen) && (
          <div className="mt-auto">
            <SidebarWidget />
          </div>
        )}
      </div>
    </aside>
  );
};

export default AppSidebar;