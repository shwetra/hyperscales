"use client";
import crypto from "crypto";

import React, { useEffect, useMemo, useState } from "react";
import {
    FaMemory,
    FaMicrochip,
    FaHdd,
    FaSlidersH,
    FaPlus,
    FaMinus,
    FaCreditCard,
    FaTrash,
    FaArrowLeft,
    FaCalendarAlt,
    FaCog,
    FaInfoCircle,
    FaServer,
    FaCheck,
    FaSpinner,
    FaCloud,
    FaTimes,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import { serialize } from "php-serialize";
import toast, { Toaster } from "react-hot-toast";
import "./VPCart.css";
import LoadingPage from "../Components/LoadingPage";
import { hostname } from "node:os";

const API_URL = "https://prodapi.hyperscales.in";

const BILLING_PERIODS = [
    { label: "Monthly", key: "monthly", short: "/mo" },
    { label: "Quarterly", key: "quarterly", short: "/3mo" },
    { label: "Semiannually", key: "semiannually", short: "/6mo" },
    { label: "Annually", key: "annually", short: "/yr" },
    { label: "Biennially", key: "biennially", short: "/2yr" },
    { label: "Triennially", key: "triennially", short: "/3yr" },
];

// OS Images mapping
const OS_IMAGES = {
    "Windows-2022": "/Images/panel/ak.png",
    "Windows 2019": "/Images/panel/ak.png",
    "ubuntu-24.04.3-x86_64": "/Images/os/ubuntu.png",
    "ubuntu-22.04.5-x86_64": "/Images/os/ubuntu.png",
    "ubuntu-22.04-x86_64": "/Images/os/ubuntu.png",
    "rocky-9.6-x86_64": "/Images/os/Rocky.png",
    "rocky-8.8-x86_64": "/Images/os/Rocky.png",
    "centos-9.6-x86_64": "/Images/os/CentOS_color_logo.svg.webp",
    "centos-8.9-x86_64": "/Images/os/CentOS_color_logo.svg.webp",
    "debian-13.0-x86_64": "/Images/os/debian.png",
    "debian-12-x86_64": "/Images/os/debian.png",
    "debian-11-x86_64": "/Images/os/debian.png",
    "almalinux-9.6-x86_64": "/Images/os/almalinux.png",
    "almalinux-9.5-x86_64": "/Images/os/almalinux.png",
    "oracle-10.0-x86_64": "/Images/os/oracle.png",
    "oracle-9.7-x86_64": "/Images/os/oracle.png",
    "oracle-9.6-x86_64": "/Images/os/oracle.png",
    "fedora-42-x86_64": "/Images/os/fedora.png",

    "none": "/Images/os/none.png",
};

// Panel Images mapping
const PANEL_IMAGES = {
    "Webmin": "/Images/panel/Webmin.png",
    "Webuzo": "/Images/panel/webuzo.png",
    "Plesk": "/Images/panel/plesk.png",
    "cPanel": "/Images/panel/cpanel.png",
    "Webmin": "/Images/panel/webmin.png",
    "Interworx": "/Images/panel/interworx.png",
    "ISPConfig": "/Images/panel/ispconfig.png",
    "CentOS Web Panel": "/Images/panel/CentOS_color_logo.svg.webp",
    "VestaCP": "/Images/panel/vestacp.png",
    "CyberPanel": "/Images/panel/cyper panel.png",

    "none": "/Images/os/none.png",
    "DirectAdmin": "/images/panel/direct admin.png",
    "CloudPanel": "/images/panel/CloudPanel.png",
    "HestiaCP": "/images/panel/HestiaCP.png",
    "FASTPANEL": "/images/panel/FASTPANEL.png",
    "aaPanel": "/images/panel/aaPanel.png",
    // "KUSANAGI": "/images/panel/kusanagi.svg",
    // "Kusanagi": "/images/panel/kusanagi.svg",
    "Dokploy": "/images/panel/Dokploy.png",
    "Coolify": "/images/panel/coolify-logo (1).png",
    "AdminBolt": "/images/panel/AdminBolt.png",
    "Easypanel": "/images/panel/Easypanel.png",
    // "Cosmos": "/images/panel/cosmos.svg",
    "Cloudron": "/images/panel/Cloudron.png",
    "TinyCP": "/images/panel/TinyCP.png",
};

const VPCart = () => {
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cartData, setCartData] = useState(null);

    const [selectedPeriod, setSelectedPeriod] = useState(null);
    const [selectedOS, setSelectedOS] = useState(null);
    const [selectedPanel, setSelectedPanel] = useState(null);

    const [expandedPeriods, setExpandedPeriods] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Modal states
    const [showOSModal, setShowOSModal] = useState(false);
    const [showPanelModal, setShowPanelModal] = useState(false);
    const [osSearchTerm, setOsSearchTerm] = useState("");
    const [panelSearchTerm, setPanelSearchTerm] = useState("");

    // Base resources already included in the VPS plan
    const [baseConfig, setBaseConfig] = useState({
        ram: 0,
        cpu: 0,
        disk: 0,
    });

    // Extra resources selected by user
    const [addonConfig, setAddonConfig] = useState({
        ramMB: 0,
        cpu: 0,
        diskGB: 0,
    });

    // WHMCS configurable option information
    const [resourceConfigs, setResourceConfigs] = useState({
        ram: {
            id: null,
            incrementMB: 4096,
            maxMB: 131072,
            pricePerUnit: {},
        },
        cpu: {
            id: null,
            increment: 2,
            max: 80,
            pricePerUnit: {},
        },
        disk: {
            id: null,
            increment: 10,
            max: 1024,
            pricePerUnit: {},
        },
    });

    const [osOptions, setOsOptions] = useState([]);
    const [panelOptions, setPanelOptions] = useState([]);
const [hostname] = useState(
    () => `vps-${globalThis.crypto.randomUUID().split("-")[0]}`
);
    // Prices for selected billing period
    const [basePrice, setBasePrice] = useState(0);
    const [osPrice, setOsPrice] = useState(0);
    const [panelPrice, setPanelPrice] = useState(0);
    const [ramAddonPrice, setRamAddonPrice] = useState(0);
    const [cpuAddonPrice, setCpuAddonPrice] = useState(0);
    const [diskAddonPrice, setDiskAddonPrice] = useState(0);
    const [setupFee, setSetupFee] = useState(0);
    const [subtotal, setSubtotal] = useState(0);
    const [gstAmount, setGstAmount] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);

    const GST_RATE = 0.18;

    // ✅ Helper to check if OS is selected (not "none")
    const isOSSelected =
        selectedOS &&
        selectedOS.id !== "none" &&
        selectedOS.name?.toLowerCase() !== "none" &&
        selectedOS.rawName?.toLowerCase() !== "none";
    const isPanelSelected = selectedPanel && selectedPanel.id !== "none" && selectedPanel.name !== "None";

    // Filtered OS and Panel options
    const filteredOS = useMemo(() => {
        if (!osSearchTerm) return osOptions;
        return osOptions.filter(os =>
            os.name?.toLowerCase().includes(osSearchTerm.toLowerCase())
        );
    }, [osOptions, osSearchTerm]);

    const filteredPanel = useMemo(() => {
        if (!panelSearchTerm) return panelOptions;
        return panelOptions.filter(panel =>
            panel.name?.toLowerCase().includes(panelSearchTerm.toLowerCase())
        );
    }, [panelOptions, panelSearchTerm]);

    useEffect(() => {
        fetchProductData();
    }, []);

    const fetchProductData = async () => {
        try {
            setLoading(true);
            setError("");

            const stored = localStorage.getItem("cartItem");

            if (!stored) {
                setLoading(false);
                return;
            }

            const cartItem = JSON.parse(stored);
            const pid = cartItem?.pid;

            if (!pid) {
                throw new Error("No product ID found in cart.");
            }

            const response = await fetch(`${API_URL}/api/whmcs/product/${pid}`);

            if (!response.ok) {
                throw new Error(`Unable to load product. HTTP ${response.status}`);
            }

            const json = await response.json();
            console.log("📦 WHMCS PRODUCT:", json);

            if (!json?.success || !json?.data?.products?.product) {
                throw new Error("Product not found.");
            }

            const product = json.data.products.product[0];

            const periods = extractPricing(product);

            if (!periods.length) {
                throw new Error("No valid billing prices found.");
            }

            const configs = extractConfigOptions(product);
            const base = extractBaseConfig(product.description);

            const preferredOrder = [
                "Triennially",
                "Biennially",
                "Annually",
                "Semiannually",
                "Quarterly",
                "Monthly",
            ];

            let defaultPeriod = null;

            for (const periodName of preferredOrder) {
                const found = periods.find((item) => item.period === periodName);
                if (found) {
                    defaultPeriod = found;
                    break;
                }
            }

            if (!defaultPeriod) {
                defaultPeriod = periods[0];
            }

            const defaultOS =
                configs.osOptions.find((os) =>
                    os.name?.toLowerCase().includes("ubuntu")
                ) ||
                configs.osOptions[0] ||
                { id: "none", name: "None", pricing: {} };

            const defaultPanel =
                configs.panelOptions.find(
                    (panel) => panel.name?.toLowerCase() === "none"
                ) ||
                configs.panelOptions[0] ||
                { id: "none", name: "None", pricing: {} };

            const setupFeeValue = parseFloat(product?.pricing?.INR?.msetupfee) || 0;

            setCartData(product);
            setAvailablePeriods(periods);
            setSelectedPeriod(defaultPeriod);
            setBaseConfig(base);
            setOsOptions(configs.osOptions);
            setPanelOptions(configs.panelOptions);
            setResourceConfigs(configs.resourceConfigs);
            setSelectedOS(defaultOS);
            setSelectedPanel(defaultPanel);
            setSetupFee(setupFeeValue);

            calculateTotals({
                period: defaultPeriod,
                os: defaultOS,
                panel: defaultPanel,
                addons: { ramMB: 0, cpu: 0, diskGB: 0 },
                resourceConfig: configs.resourceConfigs,
                setup: setupFeeValue,
            });
        } catch (err) {
            console.error("❌ Product loading error:", err);
            setError(err?.message || "Failed to load VPS product.");
        } finally {
            setLoading(false);
        }
    };

    const [availablePeriods, setAvailablePeriods] = useState([]);

    const extractBaseConfig = (description) => {
        if (!description) {
            return { ram: 0, cpu: 0, disk: 0 };
        }

        const cleanDesc = description
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim();

        let ram = 0;
        let cpu = 0;
        let disk = 0;

        const ramMatch = cleanDesc.match(/(?:RAM|Memory)[:.]?\s*(\d+(?:\.\d+)?)\s*GB/i);
        if (ramMatch) {
            ram = parseFloat(ramMatch[1]);
        }

        const cpuMatch = cleanDesc.match(/(?:CPU|vCPU|Cores)[:.]?\s*(\d+)/i);
        if (cpuMatch) {
            cpu = parseInt(cpuMatch[1], 10);
        }

        const diskMatch = cleanDesc.match(/(?:Storage|Disk|Space)[:.]?\s*(\d+(?:\.\d+)?)\s*GB/i);
        if (diskMatch) {
            disk = parseFloat(diskMatch[1]);
        }

        return { ram, cpu, disk };
    };

    const extractPricing = (product) => {
        const inr = product?.pricing?.INR;
        if (!inr) return [];

        const prices = [];

        BILLING_PERIODS.forEach((period) => {
            const value = parseFloat(inr[period.key]);
            if (!Number.isNaN(value) && value >= 0) {
                prices.push({
                    period: period.label,
                    key: period.key,
                    short: period.short,
                    value,
                    price: `₹${value.toFixed(2)}`,
                });
            }
        });

        return prices;
    };

    const getPriceForPeriod = (pricing, period) => {
        if (!pricing || !period) return 0;

        const periodInfo = BILLING_PERIODS.find((item) => item.label === period);
        if (!periodInfo) return 0;

        return parseFloat(pricing?.[periodInfo.key]) || 0;
    };

    const createPriceMap = (pricing) => {
        const result = {};

        BILLING_PERIODS.forEach((period) => {
            const value = parseFloat(pricing?.[period.key]);
            if (!Number.isNaN(value) && value >= 0) {
                result[period.label] = value;
            }
        });

        return result;
    };

    const extractConfigOptions = (product) => {
        const configOptions = product?.configoptions?.configoption || [];

        // OS
        const osConfig = configOptions.find(
            (option) => option.name?.trim().toLowerCase() === "operating system"
        );

        const extractedOS =
            osConfig?.options?.option?.map((option) => ({
                id: String(option.id),
                name: option.name,
                rawName: option.rawName || option.name,
                pricing: option.pricing?.INR || {},
            })) || [];

        // Panel
        const panelConfig = configOptions.find(
            (option) => option.name?.trim().toLowerCase() === "control panel"
        );

        const extractedPanel =
            panelConfig?.options?.option?.map((option) => ({
                id: String(option.id),
                name: option.name,
                rawName: option.rawName || option.name,
                pricing: option.pricing?.INR || {},
            })) || [];

        // RAM
        const ramConfig = configOptions.find(
            (option) => option.name?.trim().toLowerCase() === "ram"
        );

        const ramOption = ramConfig?.options?.option?.[0];
        const ramPriceMap = createPriceMap(ramOption?.pricing?.INR);

        const ramResourceConfig = {
            id: ramConfig?.id ? Number(ramConfig.id) : null,
            incrementMB: 4096,
            maxMB: Number(ramConfig?.maxqty) || 131072,
            pricePerUnit: ramPriceMap,
        };

        // CPU
        const cpuConfig = configOptions.find(
            (option) => option.name?.trim().toLowerCase() === "cpu cores"
        );

        const cpuOption = cpuConfig?.options?.option?.[0];
        const cpuPriceMap = createPriceMap(cpuOption?.pricing?.INR);

        const cpuResourceConfig = {
            id: cpuConfig?.id ? Number(cpuConfig.id) : null,
            increment: 2,
            max: Number(cpuConfig?.maxqty) || 80,
            pricePerUnit: cpuPriceMap,
        };

        // Disk
        const diskConfig = configOptions.find(
            (option) => option.name?.trim().toLowerCase() === "space"
        );

        const diskOption = diskConfig?.options?.option?.[0];
        const diskPriceMap = createPriceMap(diskOption?.pricing?.INR);

        const diskResourceConfig = {
            id: diskConfig?.id ? Number(diskConfig.id) : null,
            increment: 10,
            max: Number(diskConfig?.maxqty) || 1024,
            pricePerUnit: diskPriceMap,
        };

        const result = {
            osOptions: extractedOS,
            panelOptions: extractedPanel,
            resourceConfigs: {
                ram: ramResourceConfig,
                cpu: cpuResourceConfig,
                disk: diskResourceConfig,
            },
        };

        console.log("🧩 CONFIGURATION:", result);
        return result;
    };

    const calculateTotals = ({
        period,
        os,
        panel,
        addons,
        resourceConfig,
        setup,
    }) => {
        if (!period) return;

        const basePriceValue = Number(period.value) || 0;
        const osPriceValue = os?.pricing ? getPriceForPeriod(os.pricing, period.period) : 0;
        const panelPriceValue = panel?.pricing ? getPriceForPeriod(panel.pricing, period.period) : 0;

        const ramPricePerMB = resourceConfig?.ram?.pricePerUnit?.[period.period] || 0;
        const ramAddonPriceValue = Number(addons?.ramMB || 0) * Number(ramPricePerMB);

        const cpuPricePerCore = resourceConfig?.cpu?.pricePerUnit?.[period.period] || 0;
        const cpuAddonPriceValue = Number(addons?.cpu || 0) * Number(cpuPricePerCore);

        const diskPricePerGB = resourceConfig?.disk?.pricePerUnit?.[period.period] || 0;
        const diskAddonPriceValue = Number(addons?.diskGB || 0) * Number(diskPricePerGB);

        const subtotalValue =
            basePriceValue +
            osPriceValue +
            panelPriceValue +
            ramAddonPriceValue +
            cpuAddonPriceValue +
            diskAddonPriceValue +
            Number(setup || 0);

        const gstValue = subtotalValue * GST_RATE;
        const totalValue = subtotalValue + gstValue;

        setBasePrice(basePriceValue);
        setOsPrice(osPriceValue);
        setPanelPrice(panelPriceValue);
        setRamAddonPrice(ramAddonPriceValue);
        setCpuAddonPrice(cpuAddonPriceValue);
        setDiskAddonPrice(diskAddonPriceValue);
        setSubtotal(subtotalValue);
        setGstAmount(gstValue);
        setTotalPrice(totalValue);

        console.log("💰 PRICE CALCULATION:", {
            billingPeriod: period.period,
            basePrice: basePriceValue,
            osPrice: osPriceValue,
            panelPrice: panelPriceValue,
            ramMB: addons?.ramMB || 0,
            ramPricePerMB,
            ramTotal: ramAddonPriceValue,
            cpu: addons?.cpu || 0,
            cpuPricePerCore,
            cpuTotal: cpuAddonPriceValue,
            diskGB: addons?.diskGB || 0,
            diskPricePerGB,
            diskTotal: diskAddonPriceValue,
            setupFee: setup,
            subtotal: subtotalValue,
            gst: gstValue,
            total: totalValue,
        });
    };

    const updateAddon = (resource, value) => {
        if (!selectedPeriod) return;

        const config = resourceConfigs[resource];
        let newValue;

        if (resource === "ram") {
            const current = addonConfig.ramMB;
            const increment = config.incrementMB || 4096;

            if (value === "up") {
                newValue = Math.min(current + increment, config.maxMB);
            } else if (value === "down") {
                newValue = Math.max(current - increment, 0);
            } else {
                newValue = Math.round(Number(value) / increment) * increment;
                newValue = Math.min(Math.max(newValue, 0), config.maxMB);
            }

            const newAddons = { ...addonConfig, ramMB: newValue };
            setAddonConfig(newAddons);
            calculateTotals({
                period: selectedPeriod,
                os: selectedOS,
                panel: selectedPanel,
                addons: newAddons,
                resourceConfig: resourceConfigs,
                setup: setupFee,
            });
            return;
        }

        if (resource === "cpu") {
            const current = addonConfig.cpu;
            const increment = config.increment || 2;

            if (value === "up") {
                newValue = Math.min(current + increment, config.max);
            } else if (value === "down") {
                newValue = Math.max(current - increment, 0);
            } else {
                newValue = Math.round(Number(value) / increment) * increment;
                newValue = Math.min(Math.max(newValue, 0), config.max);
            }

            const newAddons = { ...addonConfig, cpu: newValue };
            setAddonConfig(newAddons);
            calculateTotals({
                period: selectedPeriod,
                os: selectedOS,
                panel: selectedPanel,
                addons: newAddons,
                resourceConfig: resourceConfigs,
                setup: setupFee,
            });
            return;
        }

        if (resource === "disk") {
            const current = addonConfig.diskGB;
            const increment = config.increment || 10;

            if (value === "up") {
                newValue = Math.min(current + increment, config.max);
            } else if (value === "down") {
                newValue = Math.max(current - increment, 0);
            } else {
                newValue = Math.round(Number(value) / increment) * increment;
                newValue = Math.min(Math.max(newValue, 0), config.max);
            }

            const newAddons = { ...addonConfig, diskGB: newValue };
            setAddonConfig(newAddons);
            calculateTotals({
                period: selectedPeriod,
                os: selectedOS,
                panel: selectedPanel,
                addons: newAddons,
                resourceConfig: resourceConfigs,
                setup: setupFee,
            });
        }
    };

    const selectPeriod = (period) => {
        setSelectedPeriod(period);
        setExpandedPeriods(false);
        calculateTotals({
            period,
            os: selectedOS,
            panel: selectedPanel,
            addons: addonConfig,
            resourceConfig: resourceConfigs,
            setup: setupFee,
        });
    };

    const selectOS = (os) => {
        setSelectedOS(os);
        setShowOSModal(false);
        setOsSearchTerm("");
        calculateTotals({
            period: selectedPeriod,
            os,
            panel: selectedPanel,
            addons: addonConfig,
            resourceConfig: resourceConfigs,
            setup: setupFee,
        });
    };

    const selectPanel = (panel) => {
        setSelectedPanel(panel);
        setShowPanelModal(false);
        setPanelSearchTerm("");
        calculateTotals({
            period: selectedPeriod,
            os: selectedOS,
            panel,
            addons: addonConfig,
            resourceConfig: resourceConfigs,
            setup: setupFee,
        });
    };

    const togglePeriods = () => {
        setExpandedPeriods((previous) => !previous);
    };

    const getPeriodLabel = (period) => {
        const found = BILLING_PERIODS.find((item) => item.label === period);
        return found?.short || "";
    };

    const sortPeriods = (periods) => {
        return [...periods].sort((a, b) => {
            const indexA = BILLING_PERIODS.findIndex((item) => item.label === a.period);
            const indexB = BILLING_PERIODS.findIndex((item) => item.label === b.period);
            return indexA - indexB;
        });
    };

    const formatCurrency = (value) => {
        return `₹${Number(value || 0).toFixed(2)}`;
    };

    const ramGB = useMemo(() => {
        return addonConfig.ramMB / 1024;
    }, [addonConfig.ramMB]);

    const removeFromCart = () => {
        localStorage.removeItem("cartItem");
        window.dispatchEvent(new Event("cartUpdated"));
        router.push("/vps-hosting");
    };

    const goBack = () => {
        router.back();
    };

    const findConfigOptionId = (name) => {
        if (!cartData) return null;

        const options = cartData?.configoptions?.configoption || [];
        const found = options.find(
            (option) => option.name?.trim().toLowerCase() === name.trim().toLowerCase()
        );

        return found?.id ? Number(found.id) : null;
    };


    console.log(isOSSelected, "djh")
    const createOrder = async () => {
        // if (!cartData || !selectedPeriod) return;

        // // ✅ Validate OS is selected
        // if (!isOSSelected || isOSSelected) {
        //     toast.error("Please select an Operating System", {
        //         duration: 4000,
        //         position: "top-center",
        //         style: {
        //             background: "#ff4d4f",
        //             color: "#fff",
        //             padding: "16px 24px",
        //             borderRadius: "12px",
        //             fontSize: "16px",
        //         },
        //         icon: "⚠️",
        //     });
        //     return;
        // }

        // setIsSubmitting(true);
        // setError("");

        try {
            const productType =
                cartData.gid === 1
                    ? "vps"
                    : cartData.gid === 2
                        ? "hosting"
                        : cartData.gid === 10
                            ? "dedicated"
                            : "other";

            const configOptions = {};

            // Operating System
            if (isOSSelected) {
                const osConfigId = findConfigOptionId("Operating System");
                if (osConfigId) {
                    configOptions[String(osConfigId)] = Number(selectedOS.id);
                }
            }

            // Control Panel
            if (isPanelSelected) {
                const panelConfigId = findConfigOptionId("Control Panel");
                if (panelConfigId) {
                    configOptions[String(panelConfigId)] = Number(selectedPanel.id);
                }
            }

            // RAM
            const extraRamMB = Number(addonConfig.ramMB || 0);
            if (resourceConfigs.ram?.id) {
                configOptions[String(resourceConfigs.ram.id)] = extraRamMB;
            }

            // CPU
            const extraCPU = Number(addonConfig.cpu || 0);
            if (resourceConfigs.cpu?.id) {
                configOptions[String(resourceConfigs.cpu.id)] = extraCPU;
            }

            // SPACE
            const extraDiskGB = Number(addonConfig.diskGB || 0);
            if (resourceConfigs.disk?.id) {
                configOptions[String(resourceConfigs.disk.id)] = extraDiskGB;
            }

            const serializedConfigOptions = serialize(configOptions);
            const encodedConfigOptions = btoa(serializedConfigOptions);

            const customFields = {};
            const serializedCustomFields = serialize(customFields);
            const encodedCustomFields = btoa(serializedCustomFields);

            const baseRamGB = Number(baseConfig.ram || 0);
            const baseCPU = Number(baseConfig.cpu || 0);
            const baseDiskGB = Number(baseConfig.disk || 0);

            const extraRamGB = extraRamMB / 1024;
            const totalRamGB = baseRamGB + extraRamGB;
            const totalRamMB = Math.round(totalRamGB * 1024);
            const totalCPU = baseCPU + extraCPU;
            const totalDiskGB = baseDiskGB + extraDiskGB;

            const billingCycle = selectedPeriod.key;
            const gstRate = GST_RATE * 100;
            const cgstAmount = gstAmount / 2;
            const sgstAmount = gstAmount / 2;

            const orderData = {
                display: {
                    productName: cartData.name,
                    productType: productType,
                    productSlug: cartData.slug,
                    description: cartData.description,
                    selectedPeriod: {
                        period: selectedPeriod.period,
                        price: selectedPeriod.price,
                        label: selectedPeriod.period,
                        key: selectedPeriod.key,
                    },
                    baseConfig: {
                        ram: baseRamGB,
                        cpu: baseCPU,
                        disk: baseDiskGB,
                    },
                    addonConfig: {
                        ramMB: extraRamMB,
                        ramGB: extraRamGB,
                        cpu: extraCPU,
                        diskGB: extraDiskGB,
                    },
                    totalResources: {
                        ramGB: totalRamGB,
                        ramMB: totalRamMB,
                        cpu: totalCPU,
                        diskGB: totalDiskGB,
                    },
                    os: selectedOS?.name || "None",
                    panel: selectedPanel?.name || "None",
                    pricing: {
                        basePrice: basePrice,
                        osPrice: osPrice,
                        panelPrice: panelPrice,
                        ramAddonPrice: ramAddonPrice,
                        cpuAddonPrice: cpuAddonPrice,
                        diskAddonPrice: diskAddonPrice,
                        setupFee: setupFee,
                        subtotal: subtotal,
                        cgstAmount: cgstAmount,
                        sgstAmount: sgstAmount,
                        gstRate: gstRate,
                        totalAmount: totalPrice,
                        currency: "INR",
                    },
                },
                payload: {
                    clientid: null,
                    paymentmethod: "razorpay",
                    pid: [Number(cartData.pid)],
                    billingcycle: [billingCycle],
                    qty: [1],
                    domain: [""],
                    hostname:hostname,
                    configoptions: encodedConfigOptions,
                    customfields: encodedCustomFields,
                    noemail: true,
                    noinvoiceemail: true,
                    noinvoice: false,
                    productName: cartData.name,
                    productType: productType,
                    resources: {
                        ram: totalRamMB,
                        cpu: totalCPU,
                        disk: totalDiskGB,
                        extraRamMB: extraRamMB,
                        extraCPU: extraCPU,
                        extraDiskGB: extraDiskGB,
                        os: selectedOS?.name || "None",
                        panel: selectedPanel?.name || "None",
                    },
                },
                billing: {
                    firstname: "",
                    lastname: "",
                    email: "",
                    phonenumber: "",
                    companyname: "",
                    address1: "",
                    address2: "",
                    city: "",
                    state: "",
                    postcode: "",
                    country: "IN",
                    notes: "",
                },
                metadata: {
                    orderDate: new Date().toISOString(),
                    status: "pending",
                    source: "vps-cart",
                    version: "1.0",
                },
            };

            console.log("📤 FINAL ORDER DATA:", orderData);

            sessionStorage.setItem("checkoutData", JSON.stringify(orderData));
            router.push("/checkout");

        } catch (err) {
            console.error("❌ ORDER ERROR:", err);
            setError(err?.message || "Failed to create order.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const proceedToCheckout = () => {
        createOrder();
    };

    if (loading) {
        return (
            <div>
                <LoadingPage/>
            </div>
        );
    }

    if (error && !cartData) {
        return (
            <div className="container py-5">
                <div className="text-center py-5">
                    <div className="display-1 text-danger mb-3">⚠️</div>
                    <h4 className="text-danger">{error}</h4>
                    <button className="btn btn-primary mt-3" onClick={() => router.push("/vps-hosting")}>
                        Browse VPS Plans
                    </button>
                </div>
            </div>
        );
    }

    if (!cartData) {
        return (
            <div className="container py-5">
                <div className="text-center py-5">
                    <div className="display-1 text-muted mb-3">🛒</div>
                    <h3 className="text-muted">Your cart is empty</h3>
                    <button className="btn btn-primary mt-3" onClick={() => router.push("/vps-hosting")}>
                        Browse VPS Plans
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="vps-cart">
            <Toaster />
            <div className="container py-4">
                {error && (
                    <div className="alert alert-danger mb-4">{error}</div>
                )}

                {/* Header */}
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <button className="btn btn-outline-secondary rounded-pill px-4" onClick={goBack}>
                        <FaArrowLeft className="me-2" /> Continue Shopping
                    </button>
                   
                </div>

                <div className="row g-4">
                    {/* Left Column */}
                    <div className="col-lg-7">
                        <div className="product-card card border-0">
                            <div className="card-body p-4 p-lg-5">
                                {/* Product Header */}
                                <div className="d-flex align-items-center gap-3 mb-4">
                                    <div className="bg-primary bg-opacity-10 p-3 rounded-4">
                                        <FaServer className="display-4 text-primary" />
                                    </div>
                                    <div>
                                        <h2 className="fw-bold mb-1">{cartData.name}</h2>
                                        <p className="text-muted mb-0">VPS & Cloud Server</p>
                                        <div className="d-flex gap-2 mt-1 flex-wrap">
                                            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">
                                                <FaCheck className="me-1" /> Instant Setup
                                            </span>
                                            <span className="badge bg-success bg-opacity-10 text-success rounded-pill">
                                                <FaServer className="me-1" /> SSD Storage
                                            </span>
                                        </div>
                                    </div>
                                </div>


                                {/* Billing Period */}
                                <div className="mb-4">
                                    <label className="fw-bold text-muted small mb-2 d-flex align-items-center gap-2">
                                        <FaCalendarAlt className="text-primary" /> Billing Cycle
                                    </label>
                                    <div className="position-relative">
                                        <button
                                            type="button"
                                            className="btn btn-outline-primary period-btn w-100 d-flex justify-content-between align-items-center"
                                            onClick={togglePeriods}
                                        >
                                            <span>
                                                {selectedPeriod
                                                    ? `${selectedPeriod.period} ${getPeriodLabel(selectedPeriod.period)}`
                                                    : "Select Period"}
                                            </span>
                                            <span className="badge-save">
                                                {selectedPeriod?.period === "Annually" && "Save 20%"}
                                                {selectedPeriod?.period === "Biennially" && "Save 35%"}
                                                {selectedPeriod?.period === "Triennially" && "Save 45%"}
                                            </span>
                                        </button>

                                        {expandedPeriods && availablePeriods.length > 0 && (
                                            <div className="period-dropdown">
                                                {sortPeriods(availablePeriods).map((period) => {
                                                    const isSelected = selectedPeriod?.period === period.period;
                                                    const isBestValue = period.period === "Triennially";
                                                    const isPopular = period.period === "Annually";

                                                    return (
                                                        <button
                                                            type="button"
                                                            key={period.period}
                                                            className={`period-option ${isSelected ? "active" : ""}`}
                                                            onClick={() => selectPeriod(period)}
                                                        >
                                                            <div className="d-flex justify-content-between align-items-center gap-2">
                                                                <div>
                                                                    <strong>{period.period}</strong>
                                                                    <span className="ms-2 small">{period.price}</span>
                                                                </div>
                                                                {isBestValue && (
                                                                    <span className="badge bg-warning text-dark rounded-pill">Best Value</span>
                                                                )}
                                                                {isPopular && !isBestValue && (
                                                                    <span className="badge bg-info text-white rounded-pill">Popular</span>
                                                                )}
                                                                {isSelected && <FaCheck className="ms-2" />}
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* OS Selection - Modal Trigger */}
                                <div className="mb-3">
                                    <label className="fw-bold text-muted small mb-2 d-flex align-items-center gap-2">
                                        <FaCloud className="text-primary" /> Operating System
                                        {!isOSSelected && (
                                            <span className="text-danger ms-2" style={{ fontSize: "12px" }}>
                                                *Required
                                            </span>
                                        )}
                                    </label>
                                    <div
                                        className={`selection-card ${!isOSSelected ? "selection-required" : ""}`}
                                        onClick={() => setShowOSModal(true)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="selection-icon">
                                                <img
                                                    src={isOSSelected ? (OS_IMAGES[selectedOS?.rawName] || OS_IMAGES["none"]) : OS_IMAGES["none"]}
                                                    alt={selectedOS?.name || "OS"}
                                                    className="os-icon"
                                                    onError={(e) => {
                                                        e.target.src = OS_IMAGES["none"];
                                                    }}
                                                />
                                            </div>
                                            <div className="flex-grow-1">
                                                <div className="fw-bold">
                                                    {isOSSelected ? selectedOS?.name : "Select OS"}
                                                    {!isOSSelected && (
                                                        <span className="text-danger ms-2">⚠️</span>
                                                    )}
                                                </div>
                                                {isOSSelected && selectedOS?.name !== "None" && osPrice > 0 && (
                                                    <small className="text-muted">
                                                        +{formatCurrency(osPrice)}
                                                    </small>
                                                )}
                                                {isOSSelected && (
                                                    <small className="text-muted text-success">
                                                        {selectedOS?.name?.toLowerCase() === "none" ||
                                                            selectedOS?.rawName?.toLowerCase() === "none"
                                                            ? "OS is not selected"
                                                            : osPrice === 0
                                                                ? "Free"
                                                                : ""}
                                                    </small>
                                                )}
                                                {!isOSSelected && (
                                                    <small className="text-muted">Please select an OS</small>
                                                )}
                                                {isOSSelected && selectedOS?.name === "None" && (
                                                    <small className="text-muted">No OS selected</small>
                                                )}
                                            </div>
                                            <FaCog className="text-muted" />
                                        </div>
                                    </div>
                                </div>

                                {/* Control Panel Selection - Modal Trigger */}
                                <div className="mb-4">
                                    <label className="fw-bold text-muted small mb-2 d-flex align-items-center gap-2">
                                        <FaCog className="text-primary" /> Control Panel
                                    </label>
                                    <div
                                        className="selection-card"
                                        onClick={() => setShowPanelModal(true)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="selection-icon">
                                                <img
                                                    src={isPanelSelected ? (PANEL_IMAGES[selectedPanel?.name] || PANEL_IMAGES["none"]) : PANEL_IMAGES["none"]}
                                                    alt={selectedPanel?.name || "Panel"}
                                                    className="panel-icon"
                                                    onError={(e) => {
                                                        e.target.src = PANEL_IMAGES["none"];
                                                    }}
                                                />
                                            </div>
                                            <div className="flex-grow-1">
                                                <div className="fw-bold">
                                                    {isPanelSelected ? selectedPanel?.name : "Select Panel"}
                                                </div>
                                                {isPanelSelected && selectedPanel?.name !== "None" && panelPrice > 0 && (
                                                    <small className="text-muted">
                                                        +{formatCurrency(panelPrice)}
                                                    </small>
                                                )}
                                                {isPanelSelected && (
                                                    <small className="text-muted text-success">
                                                        {selectedPanel?.name?.toLowerCase() === "none" ||
                                                            selectedPanel?.rawName?.toLowerCase() === "none"
                                                            ? "Control panel is not selected"
                                                            : panelPrice === 0
                                                                ? "Free"
                                                                : ""}
                                                    </small>
                                                )}
                                                {!isPanelSelected && (
                                                    <small className="text-muted">No panel selected</small>
                                                )}
                                                {isPanelSelected && selectedPanel?.name === "None" && (
                                                    <small className="text-muted">No panel selected</small>
                                                )}
                                            </div>
                                            <FaCog className="text-muted" />
                                        </div>
                                    </div>
                                </div>

                                {/* Extra Resources */}
                                <div>
                                    <h6 className="fw-bold text-muted small mb-3">
                                        <FaSlidersH className="me-2" /> Add Extra Resources
                                    </h6>
                                    <p className="text-muted small mb-3">
                                        <FaInfoCircle className="me-1" />
                                        Add more resources beyond the base configuration.
                                    </p>

                                    {/* RAM */}
                                    <div className="resource-control addon mb-3">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <div className="resource-label">
                                                <FaMemory className="text-warning" />
                                                <span className="fw-bold text small">Extra RAM</span>
                                                {addonConfig.ramMB > 0 && (
                                                    <span className="addon-badge">+{ramGB} GB</span>
                                                )}
                                            </div>
                                            <div className="text-end">
                                                <div className="fw-bold text">
                                                    {formatCurrency(ramAddonPrice)}
                                                </div>
                                                {selectedPeriod &&
                                                    resourceConfigs.ram.pricePerUnit[selectedPeriod.period] !==
                                                    undefined && (
                                                        <small className="text">
                                                            ₹{resourceConfigs.ram.pricePerUnit[selectedPeriod.period]}/MB
                                                        </small>
                                                    )}
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center gap-3">
                                            <button
                                                type="button"
                                                className="btn btn-outline-warning btn-sm rounded-circle"
                                                onClick={() => updateAddon("ram", "down")}
                                                disabled={addonConfig.ramMB <= 0}
                                            >
                                                <FaMinus />
                                            </button>
                                            <input
                                                type="range"
                                                className="form-range flex-grow-1"
                                                min={0}
                                                max={resourceConfigs.ram.maxMB}
                                                step={resourceConfigs.ram.incrementMB}
                                                value={addonConfig.ramMB}
                                                onChange={(e) => updateAddon("ram", Number(e.target.value))}
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-warning btn-sm rounded-circle"
                                                onClick={() => updateAddon("ram", "up")}
                                                disabled={addonConfig.ramMB >= resourceConfigs.ram.maxMB}
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                        <div className="d-flex justify-content-between mt-1">
                                            <small className="text">0 GB</small>
                                            <small className="text">
                                                Max: {(resourceConfigs.ram.maxMB / 1024).toFixed(0)} GB
                                            </small>
                                        </div>
                                    </div>

                                    {/* CPU */}
                                    <div className="resource-control addon mb-3">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <div className="resource-label">
                                                <FaMicrochip className="text" />
                                                <span className="fw-bold text- small">Extra CPU Cores</span>
                                                {addonConfig.cpu > 0 && (
                                                    <span className="addon-badge">+{addonConfig.cpu} Cores</span>
                                                )}
                                            </div>
                                            <div className="text-end">
                                                <div className="fw-bold text-">
                                                    {formatCurrency(cpuAddonPrice)}
                                                </div>
                                                {selectedPeriod &&
                                                    resourceConfigs.cpu.pricePerUnit[selectedPeriod.period] !==
                                                    undefined && (
                                                        <small className="text-">
                                                            ₹{resourceConfigs.cpu.pricePerUnit[selectedPeriod.period]}/Core
                                                        </small>
                                                    )}
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center gap-3">
                                            <button
                                                type="button"
                                                className="btn btn-outline-warning btn-sm rounded-circle"
                                                onClick={() => updateAddon("cpu", "down")}
                                                disabled={addonConfig.cpu <= 0}
                                            >
                                                <FaMinus />
                                            </button>
                                            <input
                                                type="range"
                                                className="form-range flex-grow-1"
                                                min={0}
                                                max={resourceConfigs.cpu.max}
                                                step={resourceConfigs.cpu.increment}
                                                value={addonConfig.cpu}
                                                onChange={(e) => updateAddon("cpu", Number(e.target.value))}
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-warning btn-sm rounded-circle"
                                                onClick={() => updateAddon("cpu", "up")}
                                                disabled={addonConfig.cpu >= resourceConfigs.cpu.max}
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                        <div className="d-flex justify-content-between mt-1">
                                            <small className="text-">0 Cores</small>
                                            <small className="text-">Max: {resourceConfigs.cpu.max} Cores</small>
                                        </div>
                                    </div>

                                    {/* Disk */}
                                    <div className="resource-control addon">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <div className="resource-label">
                                                <FaHdd className="text-" />
                                                <span className="fw-bold text- small">Extra Disk Space</span>
                                                {addonConfig.diskGB > 0 && (
                                                    <span className="addon-badge">+{addonConfig.diskGB} GB</span>
                                                )}
                                            </div>
                                            <div className="text-end">
                                                <div className="fw-bold text-">
                                                    {formatCurrency(diskAddonPrice)}
                                                </div>
                                                {selectedPeriod &&
                                                    resourceConfigs.disk.pricePerUnit[selectedPeriod.period] !==
                                                    undefined && (
                                                        <small className="text-">
                                                            ₹{resourceConfigs.disk.pricePerUnit[selectedPeriod.period]}/GB
                                                        </small>
                                                    )}
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center gap-3">
                                            <button
                                                type="button"
                                                className="btn btn-outline-warning btn-sm rounded-circle"
                                                onClick={() => updateAddon("disk", "down")}
                                                disabled={addonConfig.diskGB <= 0}
                                            >
                                                <FaMinus />
                                            </button>
                                            <input
                                                type="range"
                                                className="form-range flex-grow-1"
                                                min={0}
                                                max={resourceConfigs.disk.max}
                                                step={resourceConfigs.disk.increment}
                                                value={addonConfig.diskGB}
                                                onChange={(e) => updateAddon("disk", Number(e.target.value))}
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-warning btn-sm rounded-circle"
                                                onClick={() => updateAddon("disk", "up")}
                                                disabled={addonConfig.diskGB >= resourceConfigs.disk.max}
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                        <div className="d-flex justify-content-between mt-1">
                                            <small className="text-">0 GB</small>
                                            <small className="text-">Max: {resourceConfigs.disk.max} GB</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Summary */}
                    <div className="col-lg-5">
                        <div className="summary-card card border-0">
                            <div className="card-body p-4 p-lg-5">
                                <h5 className="fw-bold mb-1">{cartData.name}</h5>
                                <p className="text-muted small mb-3">
                                    {selectedPeriod
                                        ? `${selectedPeriod.period} — ${selectedPeriod.price}`
                                        : "N/A"}
                                </p>

                                {/* Included */}
                                <div className="included-section mb-3">
                                    <small className="text-muted d-block mb-1">
                                        <FaCheck className="text-success me-1" /> Included:
                                    </small>
                                    <div className="d-flex flex-wrap gap-1">
                                        <span className="included-badge">{baseConfig.ram} GB RAM</span>
                                        <span className="included-badge">{baseConfig.cpu} CPU Cores</span>
                                        <span className="included-badge">{baseConfig.disk} GB Storage</span>
                                    </div>
                                </div>

                                <hr />

                                {/* OS - Show warning if not selected */}
                                <div className="order-summary-item">
                                    <span className="label">
                                        » Operating System: {isOSSelected ? selectedOS?.name : "Not Selected"}
                                        {!isOSSelected && (
                                            <span className="text-danger ms-2" style={{ fontSize: "12px" }}>
                                                ⚠️ Required
                                            </span>
                                        )}
                                    </span>
                                    <span className="value">
                                        {isOSSelected && osPrice > 0 ? formatCurrency(osPrice) :
                                            isOSSelected && osPrice === 0 ? "Free" :
                                                "—"}
                                    </span>
                                </div>

                                {/* Panel */}
                                <div className="order-summary-item">
                                    <span className="label">» Control Panel: {isPanelSelected ? selectedPanel?.name : "None"}</span>
                                    <span className="value">
                                        {isPanelSelected && panelPrice > 0
                                            ? formatCurrency(panelPrice)
                                            : isPanelSelected && panelPrice === 0
                                                ? "Free"
                                                : "₹0.00"}
                                    </span>
                                </div>

                                {/* Base Price */}
                                <div className="order-summary-item">
                                    <span className="label">Base VPS ({selectedPeriod?.period || "Monthly"})</span>
                                    <span className="value">{formatCurrency(basePrice)}</span>
                                </div>

                                {/* RAM */}
                                {addonConfig.ramMB > 0 && (
                                    <div className="order-summary-item">
                                        <span className="label">» Extra RAM: +{ramGB} GB</span>
                                        <span className="value">{formatCurrency(ramAddonPrice)}</span>
                                    </div>
                                )}

                                {/* CPU */}
                                {addonConfig.cpu > 0 && (
                                    <div className="order-summary-item">
                                        <span className="label">» Extra CPU: +{addonConfig.cpu} Cores</span>
                                        <span className="value">{formatCurrency(cpuAddonPrice)}</span>
                                    </div>
                                )}

                                {/* Disk */}
                                {addonConfig.diskGB > 0 && (
                                    <div className="order-summary-item">
                                        <span className="label">» Extra Space: +{addonConfig.diskGB} GB</span>
                                        <span className="value">{formatCurrency(diskAddonPrice)}</span>
                                    </div>
                                )}

                                {/* Setup */}
                                {setupFee > 0 && (
                                    <div className="order-summary-item">
                                        <span className="label">Setup Fee</span>
                                        <span className="value">{formatCurrency(setupFee)}</span>
                                    </div>
                                )}

                                <hr />

                                {/* Subtotal */}
                                <div className="order-summary-total">
                                    <span>Subtotal</span>
                                    <span>{formatCurrency(subtotal)}</span>
                                </div>

                                {/* GST */}
                                <div className="order-summary-item">
                                    <span className="label">GST @ 18%</span>
                                    <span className="value">{formatCurrency(gstAmount)}</span>
                                </div>

                                <hr />

                                {/* Total */}
                                <div className="order-summary-total total-row">
                                    <span>Total Due Today</span>
                                    <span className="total-due">{formatCurrency(totalPrice)}</span>
                                </div>

                                {/* Checkout */}
                                <button
                                    type="button"
                                    className={`btn btn-success w-100 checkout-btn d-flex align-items-center justify-content-center gap-2 mt-3 ${!isOSSelected ? "btn-disabled" : ""}`}
                                    onClick={proceedToCheckout}
                                    disabled={isSubmitting || !isOSSelected}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <FaSpinner className="fa-spin" /> Creating Order...
                                        </>
                                    ) : (
                                        <>
                                            <FaCreditCard className="fs-5" /> Checkout
                                        </>
                                    )}
                                </button>
                                {!isOSSelected && (
                                    <small className="text-danger d-block text-center mt-2">
                                        ⚠️ Please select an Operating System to proceed
                                    </small>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* OS MODAL */}
            {showOSModal && (
                <div className="modal-overlay" onClick={() => setShowOSModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h5 className="modal-title">
                                <FaCloud className="me-2 text-primary" /> Select Operating System
                            </h5>
                            <button
                                type="button"
                                className="modal-close"
                                onClick={() => setShowOSModal(false)}
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="modal-search">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search operating systems..."
                                value={osSearchTerm}
                                onChange={(e) => setOsSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="modal-grid">
                            {filteredOS.map((os) => {
                                const isSelected = selectedOS?.id === os.id;
                                const price = selectedPeriod
                                    ? getPriceForPeriod(os.pricing, selectedPeriod.period)
                                    : 0;

                                const isNone = os.id === "none";
                                const showPrice = !isNone && price > 0;
                                const isFree = !isNone && price === 0;

                                return (
                                    <div
                                        key={os.id}
                                        className={`modal-item ${isSelected ? "selected" : ""}`}
                                        onClick={() => selectOS(os)}
                                    >
                                        <div className="modal-item-icon">
                                            <img
                                                src={OS_IMAGES[os.name] || OS_IMAGES["none"]}
                                                alt={os.name}
                                                className="os-icon"
                                                onError={(e) => {
                                                    e.currentTarget.src = OS_IMAGES["none"];
                                                }}
                                            />
                                        </div>
                                        <div className="modal-item-info">
                                            <div className="modal-item-name">{os.name}</div>
                                            <div className="modal-item-price">
                                                {(
                                                    os.name?.toLowerCase() === "none" ||
                                                    os.rawName?.toLowerCase() === "none"
                                                )
                                                    ? "OS is not selected"
                                                    : showPrice
                                                        ? `+${formatCurrency(price)}`
                                                        : isFree
                                                            ? "Free"
                                                            : ""
                                                }
                                            </div>
                                        </div>
                                        {isSelected && (
                                            <div className="modal-item-check">
                                                <FaCheck className="text-success" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {filteredOS.length === 0 && (
                                <div className="modal-empty">
                                    <p className="text-muted">No operating systems found.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* PANEL MODAL */}
            {showPanelModal && (
                <div className="modal-overlay" onClick={() => setShowPanelModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h5 className="modal-title">
                                <FaCog className="me-2 text-primary" /> Select Control Panel
                            </h5>
                            <button
                                type="button"
                                className="modal-close"
                                onClick={() => setShowPanelModal(false)}
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="modal-search">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search control panels..."
                                value={panelSearchTerm}
                                onChange={(e) => setPanelSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="modal-grid">
                            {filteredPanel.map((panel) => {
                                const isSelected = selectedPanel?.id === panel.id;
                                const price = selectedPeriod
                                    ? getPriceForPeriod(panel.pricing, selectedPeriod.period)
                                    : 0;

                                const isNone = panel.id === "none";
                                const showPrice = !isNone && price > 0;
                                const isFree = !isNone && price === 0;

                                return (
                                    <div
                                        key={panel.id}
                                        className={`modal-item ${isSelected ? "selected" : ""}`}
                                        onClick={() => selectPanel(panel)}
                                    >
                                        <div className="modal-item-icon">
                                            <img
                                                src={PANEL_IMAGES[panel.name] || PANEL_IMAGES["none"]}
                                                alt={panel.name}
                                                className="panel-icon"
                                                onError={(e) => {
                                                    e.target.src = PANEL_IMAGES["none"];
                                                }}
                                            />
                                        </div>
                                        <div className="modal-item-info">
                                            <div className="modal-item-name">
                                                {panel.name}
                                            </div>

                                            <div className="modal-item-price">
                                                {(
                                                    panel.name?.toLowerCase() === "none" ||
                                                    panel.rawName?.toLowerCase() === "none"
                                                )
                                                    ? "Control panel is not selected"
                                                    : showPrice
                                                        ? `+${formatCurrency(price)}`
                                                        : isFree
                                                            ? "Free"
                                                            : ""
                                                }
                                            </div>
                                        </div>
                                        {isSelected && (
                                            <div className="modal-item-check">
                                                <FaCheck className="text-success" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {filteredPanel.length === 0 && (
                                <div className="modal-empty">
                                    <p className="text-muted">No control panels found.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VPCart;