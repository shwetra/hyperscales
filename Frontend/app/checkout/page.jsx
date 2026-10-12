// "use client";

// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { getCurrentUser } from "../../utils/token";
// import {
//     FaArrowLeft,
//     FaUser,
//     FaEnvelope,
//     FaPhone,
//     FaLock,
//     FaShieldAlt,
//     FaCheckCircle,
//     FaSpinner,
//     FaBuilding,
//     FaMapMarkerAlt,
//     FaGlobe,
//     FaExclamationTriangle,
//     FaWallet,
//     FaCalendar,
//     FaIdCard,
//     FaInfoCircle,
//     FaFileAlt,
//     FaEdit,
//     FaCreditCard,
//     FaDollarSign,
// } from "react-icons/fa";
// import LoadingPage from "../../Components/LoadingPage";
// import { Country, State, City } from 'country-state-city';
// import Cookies from "js-cookie";

// const CheckoutPage = () => {
//     const router = useRouter();
//     const [loading, setLoading] = useState(true);
//     const [submitting, setSubmitting] = useState(false);
//     const [orderData, setOrderData] = useState(null);
//     const [user, setUser] = useState(null);
//     const [razorpayLoaded, setRazorpayLoaded] = useState(false);
//     const [isGstRegistered, setIsGstRegistered] = useState(false);
//     const [updatingClient, setUpdatingClient] = useState(false);
//     const [countries, setCountries] = useState([]);
//     const [states, setStates] = useState([]);
//     const [cities, setCities] = useState([]);
//     const [loadingLocationData, setLoadingLocationData] = useState(true);
    
//     const [hostname] = useState(
//         () => `service-${globalThis.crypto.randomUUID().split("-")[0]}`
//     );
//     // Credit balance states
//     const [creditBalance, setCreditBalance] = useState(0);
//     const [paymentMethod, setPaymentMethod] = useState('razorpay'); // 'razorpay', 'credit_mixed', 'credit_full'
//     const [useCreditBalance, setUseCreditBalance] = useState(false);
//     const [remainingAmount, setRemainingAmount] = useState(0);
//     const [fetchingCredit, setFetchingCredit] = useState(false);

//     const [formData, setFormData] = useState({
//         firstname: '',
//         lastname: '',
//         email: '',
//         phonenumber: '',
//         companyname: '',
//         address1: '',
//         address2: '',
//         city: '',
//         state: '',
//         postcode: '',
//         country: 'IN',
//         notes: '',
//         gst_tax_id: '',
//         is_gst_registered: false,
//         tax_id: ''
//     });

//     const [errors, setErrors] = useState({});
//     const [originalUserData, setOriginalUserData] = useState(null);





//     //   let stored = localStorage.getItem('cartItem');
//     //   const { pid, page, quantity = 1 } = JSON.parse(stored);


//     // ✅ Main initialization
//     useEffect(() => {
//         const init = async () => {
//             setLoadingLocationData(true);
            
//             // Load all countries first
//             const allCountries = Country.getAllCountries();
//             setCountries(allCountries);
//             console.log('📍 Countries loaded:', allCountries.length);
            
//             // Load user data from API FIRST
//             await loadUserFromAPI();
            
//             // Load checkout data (but don't override API data)
//             loadCheckoutData();
//             loadRazorpayScript();
            
//             // After user data is loaded, load states and cities
//             await loadLocationDataAfterUser();
            
//             setLoadingLocationData(false);
//             setLoading(false);
//         };
//         init();
//     }, []);

//     // Fetch credit balance when orderData is available
//     useEffect(() => {
//         if (orderData && user) {
//             fetchCreditBalance();
//         }
//     }, [orderData, user]);

//     // Update remaining amount when payment method or credit balance changes
//     useEffect(() => {
//         if (orderData && creditBalance > 0) {
//             const total = orderData?.display?.pricing?.totalAmount || 0;
//             if (paymentMethod === 'credit_mixed') {
//                 const remaining = Math.max(0, total - creditBalance);
//                 setRemainingAmount(remaining);
//                 setUseCreditBalance(true);
//             } else if (paymentMethod === 'credit_full') {
//                 setRemainingAmount(0);
//                 setUseCreditBalance(true);
//             } else {
//                 setRemainingAmount(total);
//                 setUseCreditBalance(false);
//             }
//         }
//     }, [paymentMethod, creditBalance, orderData]);

//     const loadCheckoutData = () => {
//         const data = sessionStorage.getItem('checkoutData');
//         if (data) {
//             try {
//                 const parsed = JSON.parse(data);
//                 console.log('📦 Checkout data loaded:', parsed);
//                 setOrderData(parsed);

//                 if (parsed.billing) {
//                     setFormData(prev => {
//                         const updated = { ...prev };
//                         Object.keys(parsed.billing).forEach(key => {
//                             if (parsed.billing[key] && !prev[key]) {
//                                 updated[key] = parsed.billing[key];
//                             }
//                         });
//                         return updated;
//                     });
//                 }
//             } catch (e) {
//                 console.error('Failed to parse checkout data:', e);
//             }
//         }
//     };

//     const loadRazorpayScript = () => {
//         if (typeof window !== 'undefined' && !window.Razorpay) {
//             const script = document.createElement('script');
//             script.src = 'https://checkout.razorpay.com/v1/checkout.js';
//             script.async = true;
//             script.onload = () => {
//                 console.log('✅ Razorpay script loaded');
//                 setRazorpayLoaded(true);
//             };
//             script.onerror = () => {
//                 console.error('❌ Failed to load Razorpay script');
//                 setRazorpayLoaded(false);
//             };
//             document.body.appendChild(script);
//         } else if (typeof window !== 'undefined' && window.Razorpay) {
//             console.log('✅ Razorpay already loaded');
//             setRazorpayLoaded(true);
//         }
//     };

//     // ✅ Fetch user's credit balance from WHMCS
//     const fetchCreditBalance = async () => {
//         setFetchingCredit(true);
//         try {
//             const userData = getCurrentUser();
//             if (!userData) return;

//             const clientId = userData.whmcs_client_id || userData.id;
            
//             if (!clientId) {
//                 console.warn('No client ID found for credit balance fetch');
//                 return;
//             }

//             console.log('📡 Fetching credit balance for client:', clientId);
            
//             const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/client/${clientId}`);
            
//             if (response.ok) {
//                 const result = await response.json();
//                 if (result.success && result.data) {
//                     const credit = parseFloat(result.data.credit) || 0;
//                     setCreditBalance(credit);
//                     console.log('✅ Credit balance fetched:', credit);
                    
//                     // Initialize payment method based on credit
//                     const total = orderData?.display?.pricing?.totalAmount || 0;
//                     if (credit > 0) {
//                         if (credit >= total) {
//                             setPaymentMethod('credit_full');
//                             setRemainingAmount(0);
//                             setUseCreditBalance(true);
//                         } else {
//                             setPaymentMethod('credit_mixed');
//                             setRemainingAmount(total - credit);
//                             setUseCreditBalance(true);
//                         }
//                     } else {
//                         setPaymentMethod('razorpay');
//                         setRemainingAmount(total);
//                         setUseCreditBalance(false);
//                     }
//                 }
//             } else {
//                 console.warn('Failed to fetch credit balance:', response.status);
//             }
//         } catch (error) {
//             console.error('Error fetching credit balance:', error);
//         } finally {
//             setFetchingCredit(false);
//         }
//     };

//     // ✅ Load user data ONLY from API
//     const loadUserFromAPI = async () => {
//         const userData = getCurrentUser();
//         if (!userData) {
//             router.push("/auth");
//             return;
//         }
//         setUser(userData);

//         try {
//             const clientId = userData.whmcs_client_id || userData.id;

//             if (clientId) {
//                 console.log('📡 Fetching client data from WHMCS API for client:', clientId);
//                 const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/client/${clientId}`);

//                 if (response.ok) {
//                     const result = await response.json();
//                     console.log('📥 API Response:', result);

//                     if (result.success && result.data) {
//                         const client = result.data;
                        
//                         const cleanValue = (value) => {
//                             return (value && value !== 'N/A') ? value : '';
//                         };

//                         const completeUserData = {
//                             id: userData.id,
//                             email: client.email || userData.email,
//                             firstname: client.firstname || userData.firstname,
//                             lastname: client.lastname || userData.lastname,
//                             business_name: client.companyname || userData.business_name || "",
//                             mobile: client.phonenumber || userData.mobile || "",
//                             phonenumber: client.phonenumber || userData.mobile || "",
//                             whmcs_client_id: client.id || userData.whmcs_client_id || userData.id,
//                             companyname: client.companyname || "",
//                             address1: cleanValue(client.address1) || "",
//                             address2: cleanValue(client.address2) || "",
//                             city: cleanValue(client.city) || "",
//                             state: cleanValue(client.state) || "",
//                             postcode: (client.postcode && client.postcode !== '00000') ? client.postcode : "",
//                             country: client.country || "IN",
//                             gst_tax_id: client.tax_id || "",
//                             tax_id: client.tax_id || "",
//                             is_gst_registered: client.tax_id ? true : false,
//                             credit: parseFloat(client.credit) || 0
//                         };

//                         console.log('✅ Setting form data from API:', completeUserData);

//                         // Update credit balance from API response
//                         if (completeUserData.credit > 0) {
//                             setCreditBalance(completeUserData.credit);
//                         }

//                         Cookies.set('user', JSON.stringify(completeUserData), { expires: 7 });

//                         setFormData({
//                             firstname: completeUserData.firstname || '',
//                             lastname: completeUserData.lastname || '',
//                             email: completeUserData.email || '',
//                             phonenumber: completeUserData.phonenumber || '',
//                             companyname: completeUserData.companyname || '',
//                             address1: completeUserData.address1 || '',
//                             address2: completeUserData.address2 || '',
//                             city: completeUserData.city || '',
//                             state: completeUserData.state || '',
//                             postcode: completeUserData.postcode || '',
//                             country: completeUserData.country || 'IN',
//                             notes: '',
//                             gst_tax_id: completeUserData.tax_id || '',
//                             is_gst_registered: completeUserData.tax_id ? true : false,
//                             tax_id: completeUserData.tax_id || ''
//                         });

//                         if (completeUserData.tax_id) {
//                             setIsGstRegistered(true);
//                         }

//                         setOriginalUserData(completeUserData);
//                         localStorage.removeItem('billingDetails');
//                     }
//                 } else {
//                     console.error('Failed to fetch API data');
//                     loadUserFromCookie(userData);
//                 }
//             }
//         } catch (error) {
//             console.error('Error fetching client data from API:', error);
//             loadUserFromCookie(userData);
//         }
//     };

//     const loadUserFromCookie = (userData) => {
//         console.log('⚠️ API failed, using cookie fallback');
//         const userCookie = Cookies.get('user');
//         if (userCookie) {
//             try {
//                 const userFromCookie = JSON.parse(userCookie);
//                 if (userFromCookie.address1 || userFromCookie.city || userFromCookie.state) {
//                     setFormData(prev => ({
//                         ...prev,
//                         firstname: userFromCookie.firstname || prev.firstname,
//                         lastname: userFromCookie.lastname || prev.lastname,
//                         email: userFromCookie.email || prev.email,
//                         phonenumber: userFromCookie.phonenumber || userFromCookie.mobile || prev.phonenumber,
//                         companyname: userFromCookie.companyname || userFromCookie.business_name || prev.companyname,
//                         address1: userFromCookie.address1 || prev.address1,
//                         address2: userFromCookie.address2 || prev.address2,
//                         city: userFromCookie.city || prev.city,
//                         state: userFromCookie.state || prev.state,
//                         postcode: userFromCookie.postcode || prev.postcode,
//                         country: userFromCookie.country || prev.country || "IN",
//                         gst_tax_id: userFromCookie.gst_tax_id || userFromCookie.tax_id || prev.gst_tax_id || '',
//                         tax_id: userFromCookie.gst_tax_id || userFromCookie.tax_id || prev.tax_id || '',
//                         is_gst_registered: userFromCookie.is_gst_registered || prev.is_gst_registered || false
//                     }));
//                     setIsGstRegistered(userFromCookie.is_gst_registered || false);
//                     setOriginalUserData(userFromCookie);
//                 }
//             } catch (e) {
//                 console.error('Error parsing user cookie:', e);
//             }
//         }
//     };

//     // ✅ FIXED: Load location data after user data is loaded
//     const loadLocationDataAfterUser = async () => {
//         console.log('📍 Loading location data with formData:', formData);
        
//         try {
//             if (formData.country) {
//                 const countryStates = State.getStatesOfCountry(formData.country);
//                 setStates(countryStates);
//                 console.log('📍 States loaded for country', formData.country, ':', countryStates.length);

//                 if (formData.state && formData.state !== 'N/A' && formData.state !== '') {
//                     console.log('📍 Looking for state:', formData.state);
                    
//                     // Try to find state by name first, then by ISO code
//                     const foundState = countryStates.find(
//                         s => s.name === formData.state || s.isoCode === formData.state
//                     );
                    
//                     if (foundState) {
//                         console.log('📍 Found state:', foundState.name, 'Code:', foundState.isoCode);
                        
//                         // Set the state name in form data for display
//                         setFormData(prev => ({
//                             ...prev,
//                             state: foundState.name
//                         }));
                        
//                         const stateCities = City.getCitiesOfState(
//                             formData.country,
//                             foundState.isoCode
//                         );
//                         setCities(stateCities);
//                         console.log('📍 Cities loaded for', foundState.name, ':', stateCities.length);
//                     } else {
//                         console.log('⚠️ State not found in package:', formData.state);
//                         setFormData(prev => ({
//                             ...prev,
//                             state: ''
//                         }));
//                         setCities([]);
//                     }
//                 } else {
//                     console.log('📍 No valid state, clearing cities');
//                     setCities([]);
//                 }
//             }
//         } catch (error) {
//             console.error('Error loading location data:', error);
//         }
//     };

//     const hasClientDataChanged = (data) => {
//         if (!originalUserData) return true;

//         const changes = [];
//         if (data.firstname !== originalUserData.firstname) changes.push('firstname');
//         if (data.lastname !== originalUserData.lastname) changes.push('lastname');
//         if (data.email !== originalUserData.email) changes.push('email');
//         if (data.phonenumber !== originalUserData.phonenumber) changes.push('phonenumber');
//         if (data.companyname !== originalUserData.companyname) changes.push('companyname');
//         if (data.address1 !== originalUserData.address1) changes.push('address1');
//         if (data.address2 !== originalUserData.address2) changes.push('address2');
//         if (data.city !== originalUserData.city) changes.push('city');
//         if (data.state !== originalUserData.state) changes.push('state');
//         if (data.postcode !== originalUserData.postcode) changes.push('postcode');
//         if (data.country !== originalUserData.country) changes.push('country');

//         const currentGst = originalUserData.gst_tax_id || originalUserData.tax_id || '';
//         const newGst = data.is_gst_registered ? data.gst_tax_id : '';
//         if (currentGst !== newGst) changes.push('gst_tax_id');
//         if (data.is_gst_registered !== originalUserData.is_gst_registered) changes.push('is_gst_registered');

//         if (changes.length > 0) {
//             console.log('📝 Changes detected:', changes);
//             return true;
//         }
//         return false;
//     };

//     // ✅ FIXED: Handle input change with proper state/city display
//     const handleInputChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         const val = type === 'checkbox' ? checked : value;

//         console.log('🔄 Input change:', name, val);

//         if (name === 'state') {
//             // Find the selected state
//             const selectedState = states.find(
//                 s => s.name === val || s.isoCode === val
//             );
            
//             // Get the state name for display
//             const stateName = selectedState?.name || val;
//             const stateCode = selectedState?.isoCode || val;

//             // Update form data with state name
//             setFormData(prev => ({
//                 ...prev,
//                 state: stateName,  // This will show the name in the select box
//                 city: '' // Reset city when state changes
//             }));

//             // Load cities for the selected state
//             if (stateCode && formData.country) {
//                 const stateCities = City.getCitiesOfState(
//                     formData.country,
//                     stateCode
//                 );
//                 setCities(stateCities);
//                 console.log('📍 Cities loaded:', stateCities.length);
//             } else {
//                 setCities([]);
//             }
//         } 
//         else if (name === 'country') {
//             const countryStates = State.getStatesOfCountry(val);
//             setStates(countryStates);
//             setFormData(prev => ({ 
//                 ...prev, 
//                 country: val, 
//                 state: '', 
//                 city: '' 
//             }));
//             setCities([]);
//         } 
//         else if (name === 'is_gst_registered') {
//             setIsGstRegistered(checked);
//             if (!checked) {
//                 setFormData(prev => ({
//                     ...prev,
//                     is_gst_registered: false,
//                     gst_tax_id: '',
//                     tax_id: ''
//                 }));
//             } else {
//                 setFormData(prev => ({
//                     ...prev,
//                     is_gst_registered: true
//                 }));
//             }
//         } 
//         else {
//             setFormData(prev => ({
//                 ...prev,
//                 [name]: val
//             }));
//         }

//         // Clear errors for this field
//         if (errors[name]) {
//             setErrors(prev => ({ ...prev, [name]: '' }));
//         }

//         // Save to localStorage
//         localStorage.setItem('billingDetails', JSON.stringify({ ...formData, [name]: val }));
//     };

//     // Handle payment method change
//     const handlePaymentMethodChange = (method) => {
//         setPaymentMethod(method);
//         const total = orderData?.display?.pricing?.totalAmount || 0;
        
//         if (method === 'credit_mixed') {
//             const remaining = Math.max(0, total - creditBalance);
//             setRemainingAmount(remaining);
//             setUseCreditBalance(true);
//         } else if (method === 'credit_full') {
//             setRemainingAmount(0);
//             setUseCreditBalance(true);
//         } else {
//             setRemainingAmount(total);
//             setUseCreditBalance(false);
//         }
        
//         console.log('💳 Payment method changed:', method, {
//             total,
//             creditBalance,
//             remainingAmount: method === 'credit_mixed' ? Math.max(0, total - creditBalance) : 
//                             method === 'credit_full' ? 0 : total
//         });
//     };

//     const validateForm = () => {
//         const newErrors = {};
//         if (!formData.firstname.trim()) newErrors.firstname = 'First name is required';
//         if (!formData.lastname.trim()) newErrors.lastname = 'Last name is required';
//         if (!formData.email.trim()) newErrors.email = 'Email is required';
//         else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//             newErrors.email = 'Please enter a valid email';
//         }
//         if (!formData.phonenumber.trim()) newErrors.phonenumber = 'Phone number is required';
//         if (!formData.address1.trim()) newErrors.address1 = 'Address is required';
//         if (!formData.city.trim()) newErrors.city = 'City is required';
//         if (!formData.state.trim()) newErrors.state = 'State is required';
//         if (!formData.postcode.trim()) newErrors.postcode = 'ZIP code is required';

//         if (formData.is_gst_registered && !formData.gst_tax_id.trim()) {
//             newErrors.gst_tax_id = 'GST/Tax ID is required for registered businesses';
//         } else if (formData.is_gst_registered && formData.gst_tax_id.trim()) {
//             if (formData.country === 'IN' && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gst_tax_id.trim().toUpperCase())) {
//                 newErrors.gst_tax_id = 'Please enter a valid GSTIN (e.g., 22AAAAA0000A1Z5)';
//             }
//         }

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const updateWhmcsClient = async (data) => {
//         if (!hasClientDataChanged(data)) {
//             console.log('⏭️ No changes detected, skipping client update');
//             return true;
//         }

//         setUpdatingClient(true);
//         try {
//             const clientId = user.whmcs_client_id || user.id;

//             if (!clientId) {
//                 throw new Error('Client ID not found');
//             }

//             const updateData = {
//                 firstname: data.firstname,
//                 lastname: data.lastname,
//                 email: data.email,
//                 phonenumber: data.phonenumber,
//                 companyname: data.companyname || "",
//                 address1: data.address1 || "N/A",
//                 address2: data.address2 || "",
//                 city: data.city || "N/A",
//                 state: data.state || "N/A",
//                 postcode: data.postcode || "00000",
//                 country: data.country,
//                 tax_id: data.is_gst_registered ? data.gst_tax_id : "",
//                 gst_tax_id: data.is_gst_registered ? data.gst_tax_id : "",
//                 is_gst_registered: data.is_gst_registered
//             };

//             console.log('📤 Updating client:', updateData);

//             const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/client/${clientId}`, {
//                 method: 'PUT',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(updateData)
//             });

//             if (!response.ok) {
//                 const errorData = await response.json();
//                 throw new Error(errorData.message || 'Failed to update client information');
//             }

//             const result = await response.json();

//             if (result.success) {
//                 const userCookie = Cookies.get('user');
//                 if (userCookie) {
//                     const userData = JSON.parse(userCookie);
//                     const updatedUserData = {
//                         ...userData,
//                         firstname: data.firstname,
//                         lastname: data.lastname,
//                         email: data.email,
//                         phonenumber: data.phonenumber,
//                         companyname: data.companyname || "",
//                         address1: data.address1 || "N/A",
//                         address2: data.address2 || "",
//                         city: data.city || "N/A",
//                         state: data.state || "N/A",
//                         postcode: data.postcode || "00000",
//                         country: data.country,
//                         business_name: data.companyname || "",
//                         gst_tax_id: data.is_gst_registered ? data.gst_tax_id : "",
//                         tax_id: data.is_gst_registered ? data.gst_tax_id : "",
//                         is_gst_registered: data.is_gst_registered
//                     };
//                     Cookies.set('user', JSON.stringify(updatedUserData), { expires: 7 });
//                     setOriginalUserData(updatedUserData);
//                 }

//                 localStorage.setItem('billingDetails', JSON.stringify(data));
//                 return true;
//             } else {
//                 throw new Error(result.message || 'Failed to update client');
//             }
//         } catch (error) {
//             console.error('Error updating WHMCS client:', error);
//             throw error;
//         } finally {
//             setUpdatingClient(false);
//         }
//     };

//     const createOrderAndPayment = async () => {
//         if (!validateForm()) {
//             return;
//         }

//         setSubmitting(true);
//         setErrors({});

//         try {
//             // Update client if data changed
//             try {
//                 await updateWhmcsClient(formData);
//                 console.log('✅ Client updated successfully');
//             } catch (updateError) {
//                 console.warn('Client update warning:', updateError);
//             }

//             const { display, payload } = orderData;
//             const totalAmount = display.pricing.totalAmount;
            
//             // Calculate payment details based on selected method
//             let amountToPay = totalAmount;
//             let useCredit = false;
//             let creditAmount = 0;
            
//             if (paymentMethod === 'credit_full' && creditBalance >= totalAmount) {
//                 // Full credit payment - NO Razorpay needed
//                 amountToPay = 0;
//                 useCredit = true;
//                 creditAmount = totalAmount;
//             } else if (paymentMethod === 'credit_mixed' && creditBalance > 0) {
//                 // Partial credit + Razorpay
//                 amountToPay = Math.max(0, totalAmount - creditBalance);
//                 useCredit = true;
//                 creditAmount = Math.min(creditBalance, totalAmount);
//             } else {
//                 // Full Razorpay payment
//                 amountToPay = totalAmount;
//                 useCredit = false;
//                 creditAmount = 0;
//             }

//             console.log('💰 Payment calculation:', {
//                 totalAmount,
//                 creditBalance,
//                 paymentMethod,
//                 amountToPay,
//                 useCredit,
//                 creditAmount
//             });

//             const orderPayload = {
//                 clientid: user.whmcs_client_id,
//                 paymentmethod: amountToPay === 0 ? "credit" : "razorpay",
//                 pid: payload.pid,
//                 billingcycle: payload.billingcycle,
//                 hostname:hostname,
//                 qty: payload.qty,
//                 domain: payload.domain || [""],
//                 configoptions: payload.configoptions,
//                 customfields: payload.customfields,
//                 priceoverride: payload.priceoverride,
//                 firstname: formData.firstname,
//                 lastname: formData.lastname,
//                 email: formData.email,
//                 phonenumber: formData.phonenumber,
//                 companyname: formData.companyname || "",
//                 address1: formData.address1 || "N/A",
//                 address2: formData.address2 || "",
//                 city: formData.city || "N/A",
//                 state: formData.state || "N/A",
//                 postcode: formData.postcode || "00000",
//                 country: formData.country,
//                 notes: formData.notes || "",
//                 gst_tax_id: formData.is_gst_registered ? formData.gst_tax_id : "",
//                 is_gst_registered: formData.is_gst_registered,
//                 tax_id: formData.is_gst_registered ? formData.gst_tax_id : "",
//                 productName: payload.productName,
//                 productType: payload.productType,
//                 amount: amountToPay, // Send remaining amount
//                 basePrice: display.pricing.basePrice,
//                 configTotal: display.pricing.configTotal,
//                 subtotal: display.pricing.subtotal,
//                 cgstAmount: display.pricing.cgstAmount,
//                 sgstAmount: display.pricing.sgstAmount,
//                 gstRate: display.pricing.gstRate,
//                 currency: display.pricing.currency || 'INR',
//                 use_credit: useCredit,
//                 credit_amount: creditAmount,
//                 original_amount: totalAmount,
//             };

//             console.log('📤 Sending to backend:', orderPayload);

//             const orderResponse = await fetch('https://prodapi.hyperscales.in/api/whmcs/create-order', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(orderPayload),
//             });

//             const orderResult = await orderResponse.json();
//             console.log('📥 Order response:', orderResult);

//             if (!orderResult.success) {
//                 throw new Error(orderResult.message || 'Failed to create order');
//             }

//             const { order } = orderResult.data;

//             // =====================================================
//             // 🎯 IMPORTANT: If amountToPay is 0, redirect directly
//             // WITHOUT opening Razorpay
//             // =====================================================
//             if (amountToPay === 0) {
//                 console.log('✅ Order fully paid with credit - No Razorpay needed');
//                 localStorage.removeItem('cartItems');
//                 localStorage.removeItem('cartItem');
//                 sessionStorage.removeItem('checkoutData');
//                 // router.push(`/orders')
//                 // Show success message with credit details
//                 router.push(`/order`);
//                 return;
//             }

//             // =====================================================
//             // ⚠️ Razorpay flow starts here ONLY if amountToPay > 0
//             // =====================================================

//             // Check if Razorpay order ID exists
//             if (!order.razorpay || !order.razorpay.orderId) {
//                 console.error('❌ Missing Razorpay order ID:', order);
//                 throw new Error('Payment initialization failed. Please try again.');
//             }

//             console.log('✅ Order created successfully:', {
//                 whmcsOrderId: order.whmcs.orderId,
//                 razorpayOrderId: order.razorpay.orderId
//             });

//             localStorage.setItem('billingDetails', JSON.stringify(formData));

//             const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
//             if (!razorpayKey || razorpayKey.includes('XXXXXXXXXXXXXXXX')) {
//                 console.error('❌ Invalid Razorpay key:', razorpayKey);
//                 setErrors({
//                     submit: 'Payment configuration error. Please contact support.'
//                 });
//                 setSubmitting(false);
//                 return;
//             }

//             if (typeof window === 'undefined' || !window.Razorpay) {
//                 console.error('❌ Razorpay not loaded');
//                 setErrors({
//                     submit: 'Payment gateway is loading. Please refresh and try again.'
//                 });
//                 setSubmitting(false);
//                 return;
//             }

//             const razorpayOptions = {
//                 key: razorpayKey,
//                 amount: Math.round(amountToPay * 100),
//                 currency: display.pricing.currency || 'INR',
//                 name: 'Hyperscale Cloud',
//                 description: `Order #${order.whmcs.orderId} - ${display.productName}`,
//                 order_id: order.razorpay.orderId,
//                 prefill: {
//                     name: `${formData.firstname} ${formData.lastname}`,
//                     email: formData.email,
//                     contact: formData.phonenumber,
//                 },
//                 notes: {
//                     orderId: order.whmcs.orderId,
//                     invoiceId: order.whmcs.invoiceId,
//                     productName: display.productName,
//                     gst_tax_id: formData.is_gst_registered ? formData.gst_tax_id : 'N/A',
//                     is_gst_registered: formData.is_gst_registered ? 'Yes' : 'No',
//                     use_credit: useCredit ? 'Yes' : 'No',
//                     credit_amount: creditAmount.toString(),
//                     original_amount: totalAmount.toString()
//                 },
//                 theme: { 
//                     color: '#28a745' 
//                 },
//                 modal: {
//                     ondismiss: () => {
//                         console.log('❌ Razorpay modal closed by user');
//                         setSubmitting(false);
//                     }
//                 },
//                 handler: async function (response) {
//                     console.log('✅ Razorpay payment response:', response);
//                     try {
//                         const verifyPayload = {
//                             razorpay_order_id: response.razorpay_order_id,
//                             razorpay_payment_id: response.razorpay_payment_id,
//                             razorpay_signature: response.razorpay_signature,
//                             whmcs_order_id: order.whmcs.orderId,
//                             whmcs_invoice_id: order.whmcs.invoiceId,
//                             amount: amountToPay,
//                             gst_tax_id: formData.is_gst_registered ? formData.gst_tax_id : "",
//                             is_gst_registered: formData.is_gst_registered,
//                             use_credit: useCredit,
//                             credit_amount: creditAmount,
//                             original_amount: totalAmount
//                         };

//                         console.log('📤 Verifying payment:', verifyPayload);

//                         const verifyResponse = await fetch('https://prodapi.hyperscales.in/api/whmcs/verify-payment', {
//                             method: 'POST',
//                             headers: { 'Content-Type': 'application/json' },
//                             body: JSON.stringify(verifyPayload),
//                         });

//                         const verifyResult = await verifyResponse.json();

//                         if (verifyResult.success) {
//                             localStorage.removeItem('cartItems');
//                             localStorage.removeItem('cartItem');
//                             sessionStorage.removeItem('checkoutData');
//                             // router.push('/order')
//                             router.push(`/order`);
//                         } else {
//                             setErrors({
//                                 submit: verifyResult.message || 'Payment verification failed. Please contact support.'
//                             });
//                             setSubmitting(false);
//                         }
//                     } catch (error) {
//                         console.error('❌ Payment verification error:', error);
//                         setErrors({
//                             submit: error.message || 'Payment processing failed. Please contact support.'
//                         });
//                         setSubmitting(false);
//                     }
//                 }
//             };

//             // Only open Razorpay if amountToPay > 0
//             console.log('🚀 Opening Razorpay modal for amount:', amountToPay);
//             const razorpay = new window.Razorpay(razorpayOptions);
//             razorpay.on('payment.failed', function (response) {
//                 console.error('❌ Razorpay payment failed:', response);
//                 setErrors({
//                     submit: response.error.description || 'Payment failed. Please try again.'
//                 });
//                 setSubmitting(false);
//             });
//             razorpay.open();

//         } catch (error) {
//             console.error('❌ Order creation error:', error);
//             setErrors({
//                 submit: error.message || 'Failed to initiate payment. Please try again.'
//             });
//             setSubmitting(false);
//         }
//     };

//     const goBack = () => router.back();

//     if (loading) return <LoadingPage />;

//     if (!orderData) {
//         return (
//             <div className="container py-5">
//                 <div className="text-center py-5">
//                     <div className="display-1 text-muted mb-3">📋</div>
//                     <h3 className="text-muted">No order data found</h3>
//                     <p className="text-muted">Please add items to your cart first.</p>
//                     <button className="btn btn-primary mt-3" onClick={() => router.push('/')}>
//                         Browse Products
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     const { display, payload } = orderData;
//     const { productName, productType, selectedPeriod, pricing } = display;
//     const totalAmount = pricing.totalAmount;

//     return (
//         <div className="checkout-page" style={{ background: '#f5f7fa', minHeight: '100vh' }}>
//             <style jsx>{`
//                 .checkout-btn {
//                     background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
//                     border: none;
//                     border-radius: 12px;
//                     padding: 16px;
//                     font-weight: 700;
//                     font-size: 18px;
//                     transition: all 0.3s ease;
//                     color: white;
//                     width: 100%;
//                 }
//                 .checkout-btn:hover:not(:disabled) {
//                     transform: translateY(-2px);
//                     box-shadow: 0 10px 30px rgba(40, 167, 69, 0.3);
//                 }
//                 .checkout-btn:disabled {
//                     opacity: 0.6;
//                     cursor: not-allowed;
//                 }
//                 .payment-badge {
//                     display: inline-flex;
//                     align-items: center;
//                     gap: 8px;
//                     background: #f8f9fa;
//                     padding: 8px 16px;
//                     border-radius: 50px;
//                     font-size: 14px;
//                     color: #6c757d;
//                 }
//                 .spin-icon {
//                     animation: spin 1s linear infinite;
//                 }
//                 @keyframes spin {
//                     from { transform: rotate(0deg); }
//                     to { transform: rotate(360deg); }
//                 }
//                 .gst-badge {
//                     background: #e8f5e9;
//                     color: #2e7d32;
//                     padding: 4px 12px;
//                     border-radius: 50px;
//                     font-size: 12px;
//                     font-weight: 600;
//                 }
//                 .gst-input-wrapper {
//                     position: relative;
//                 }
//                 .gst-input-wrapper .form-control {
//                     padding-right: 45px;
//                 }
//                 .gst-input-wrapper .gst-icon {
//                     position: absolute;
//                     right: 12px;
//                     top: 50%;
//                     transform: translateY(-50%);
//                     color: #6c757d;
//                 }
//                 .tooltip-icon {
//                     cursor: help;
//                     color: #6c757d;
//                     margin-left: 5px;
//                 }
//                 .tooltip-icon:hover {
//                     color: #28a745;
//                 }
//                 .field-note {
//                     font-size: 12px;
//                     color: #6c757d;
//                     margin-top: 4px;
//                 }
//                 .gst-toggle-wrapper {
//                     background: #f8f9fa;
//                     padding: 12px 16px;
//                     border-radius: 10px;
//                     border: 1px solid #e9ecef;
//                     margin-bottom: 15px;
//                 }
//                 .gst-toggle-wrapper .form-check-input:checked {
//                     background-color: #28a745;
//                     border-color: #28a745;
//                 }
//                 .loading-spinner-small {
//                     width: 1rem;
//                     height: 1rem;
//                     border: 2px solid #f3f3f3;
//                     border-top: 2px solid #28a745;
//                     border-radius: 50%;
//                     animation: spin 0.8s linear infinite;
//                     display: inline-block;
//                     margin-right: 8px;
//                 }
//                 .no-changes-badge {
//                     background: #e8f5e9;
//                     color: #2e7d32;
//                     padding: 6px 12px;
//                     border-radius: 50px;
//                     font-size: 12px;
//                     display: inline-flex;
//                     align-items: center;
//                     gap: 6px;
//                 }
//                 .credit-card-option {
//                     border: 2px solid #e9ecef;
//                     border-radius: 12px;
//                     padding: 12px 16px;
//                     cursor: pointer;
//                     transition: all 0.3s ease;
//                 }
//                 .credit-card-option:hover {
//                     border-color: #28a745;
//                     background: #f8f9fa;
//                 }
//                 .credit-card-option.selected {
//                     border-color: #28a745;
//                     background: #e8f5e9;
//                 }
//                 .credit-card-option .check-mark {
//                     display: none;
//                 }
//                 .credit-card-option.selected .check-mark {
//                     display: inline-block;
//                 }
//             `}</style>

//             <div className="container py-4">
//                 <button className="btn btn-outline-secondary rounded-pill px-4 mb-4" onClick={goBack}>
//                     <FaArrowLeft className="me-2" /> Back to Cart
//                 </button>

//                 <div className="row g-4">
//                     <div className="col-lg-7">
//                         <div className="card border-0 shadow-sm rounded-4">
//                             <div className="card-body p-4 p-lg-5">
//                                 <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
//                                     <FaUser className="text-primary" /> Billing Details
//                                 </h3>

//                                 {/* Credit Balance Section */}
//                                 {creditBalance > 0 && !fetchingCredit && (
//                                     <div className="mb-4 p-3 bg-success bg-opacity-10 rounded-4 border border-success border-opacity-25">
//                                         <div className="d-flex align-items-center justify-content-between">
//                                             <div className="d-flex align-items-center gap-2">
//                                                 <FaWallet className="text-success fs-4" />
//                                                 <div>
//                                                     <div className="fw-bold">Credit Balance Available</div>
//                                                     <div className="small text-muted">
//                                                         ₹{creditBalance.toFixed(2)} available in your account
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                             <div className="text-end">
//                                                 <div className="fw-bold text-success fs-5">
//                                                     ₹{creditBalance.toFixed(2)}
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 )}

//                                 {/* Payment Method Selection */}
//                                 {creditBalance > 0 && (
//                                     <div className="mb-4">
//                                         <label className="form-label fw-bold small text-muted">
//                                             <FaCreditCard className="me-1" /> Payment Method
//                                         </label>
//                                         <div className="d-flex flex-column gap-2">
//                                             <div 
//                                                 className={`credit-card-option ${paymentMethod === 'razorpay' ? 'selected' : ''}`}
//                                                 onClick={() => handlePaymentMethodChange('razorpay')}
//                                                 style={{ cursor: 'pointer' }}
//                                             >
//                                                 <div className="d-flex align-items-center justify-content-between">
//                                                     <div className="d-flex align-items-center gap-3">
//                                                         <div className="bg-primary bg-opacity-10 p-2 rounded-circle">
//                                                             <FaCreditCard className="text-primary" />
//                                                         </div>
//                                                         <div>
//                                                             <div className="fw-bold">Pay Full via Razorpay</div>
//                                                             <div className="small text-muted">
//                                                                 Pay ₹{totalAmount.toFixed(2)} using card, UPI, or netbanking
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                     <div className="check-mark text-success">
//                                                         <FaCheckCircle />
//                                                     </div>
//                                                 </div>
//                                             </div>

//                                             {creditBalance < totalAmount && (
//                                                 <div 
//                                                     className={`credit-card-option ${paymentMethod === 'credit_mixed' ? 'selected' : ''}`}
//                                                     onClick={() => handlePaymentMethodChange('credit_mixed')}
//                                                     style={{ cursor: 'pointer' }}
//                                                 >
//                                                     <div className="d-flex align-items-center justify-content-between">
//                                                         <div className="d-flex align-items-center gap-3">
//                                                             <div className="bg-success bg-opacity-10 p-2 rounded-circle">
//                                                                 <FaWallet className="text-success" />
//                                                             </div>
//                                                             <div>
//                                                                 <div className="fw-bold">Use Credit + Pay Balance</div>
//                                                                 <div className="small text-muted">
//                                                                     Use ₹{creditBalance.toFixed(2)} credit and pay ₹{(totalAmount - creditBalance).toFixed(2)} via Razorpay
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                         <div className="check-mark text-success">
//                                                             <FaCheckCircle />
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             )}

//                                             {creditBalance >= totalAmount && (
//                                                 <div 
//                                                     className={`credit-card-option ${paymentMethod === 'credit_full' ? 'selected' : ''}`}
//                                                     onClick={() => handlePaymentMethodChange('credit_full')}
//                                                     style={{ cursor: 'pointer' }}
//                                                 >
//                                                     <div className="d-flex align-items-center justify-content-between">
//                                                         <div className="d-flex align-items-center gap-3">
//                                                             <div className="bg-success bg-opacity-10 p-2 rounded-circle">
//                                                                 <FaCheckCircle className="text-success" />
//                                                             </div>
//                                                             <div>
//                                                                 <div className="fw-bold">Pay with Credit Only</div>
//                                                                 <div className="small text-muted">
//                                                                     Cover full amount ₹{totalAmount.toFixed(2)} using your credit balance
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                         <div className="check-mark text-success">
//                                                             <FaCheckCircle />
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             )}
//                                         </div>

//                                         {/* Payment Summary */}
//                                         {paymentMethod !== 'razorpay' && (
//                                             <div className="mt-3 p-3 bg-light rounded-4">
//                                                 <div className="d-flex justify-content-between mb-1">
//                                                     <span className="text-muted">Total Amount:</span>
//                                                     <span className="fw-bold">₹{totalAmount.toFixed(2)}</span>
//                                                 </div>
//                                                 {paymentMethod === 'credit_mixed' && creditBalance < totalAmount && (
//                                                     <>
//                                                         <div className="d-flex justify-content-between mb-1 text-success">
//                                                             <span>Credit Used:</span>
//                                                             <span>- ₹{creditBalance.toFixed(2)}</span>
//                                                         </div>
//                                                         <div className="d-flex justify-content-between mb-1 text-primary">
//                                                             <span>Amount to Pay via Razorpay:</span>
//                                                             <span className="fw-bold fs-5">₹{(totalAmount - creditBalance).toFixed(2)}</span>
//                                                         </div>
//                                                     </>
//                                                 )}
//                                                 {paymentMethod === 'credit_full' && creditBalance >= totalAmount && (
//                                                     <div className="d-flex justify-content-between mb-1 text-success">
//                                                         <span>Amount Covered by Credit:</span>
//                                                         <span className="fw-bold">₹{totalAmount.toFixed(2)}</span>
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}

//                                 <form onSubmit={(e) => { e.preventDefault(); createOrderAndPayment(); }}>
//                                     <div className="row g-3 mb-3">
//                                         <div className="col-md-6">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 First Name <span className="text-danger">*</span>
//                                             </label>
//                                             <input
//                                                 type="text"
//                                                 className={`form-control rounded-3 ${errors.firstname ? 'is-invalid' : ''}`}
//                                                 name="firstname"
//                                                 value={formData.firstname}
//                                                 onChange={handleInputChange}
//                                                 placeholder="John"
//                                             />
//                                             {errors.firstname && <div className="invalid-feedback">{errors.firstname}</div>}
//                                         </div>
//                                         <div className="col-md-6">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 Last Name <span className="text-danger">*</span>
//                                             </label>
//                                             <input
//                                                 type="text"
//                                                 className={`form-control rounded-3 ${errors.lastname ? 'is-invalid' : ''}`}
//                                                 name="lastname"
//                                                 value={formData.lastname}
//                                                 onChange={handleInputChange}
//                                                 placeholder="Doe"
//                                             />
//                                             {errors.lastname && <div className="invalid-feedback">{errors.lastname}</div>}
//                                         </div>
//                                     </div>

//                                     <div className="row g-3 mb-3">
//                                         <div className="col-md-6">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 <FaEnvelope className="me-1" /> Email <span className="text-danger">*</span>
//                                             </label>
//                                             <input
//                                                 type="email"
//                                                 className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
//                                                 name="email"
//                                                 value={formData.email}
//                                                 onChange={handleInputChange}
//                                                 placeholder="john@example.com"
//                                             />
//                                             {errors.email && <div className="invalid-feedback">{errors.email}</div>}
//                                         </div>
//                                         <div className="col-md-6">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 <FaPhone className="me-1" /> Phone <span className="text-danger">*</span>
//                                             </label>
//                                             <input
//                                                 type="tel"
//                                                 className={`form-control rounded-3 ${errors.phonenumber ? 'is-invalid' : ''}`}
//                                                 name="phonenumber"
//                                                 value={formData.phonenumber}
//                                                 onChange={handleInputChange}
//                                                 placeholder="+91 98765 43210"
//                                             />
//                                             {errors.phonenumber && <div className="invalid-feedback">{errors.phonenumber}</div>}
//                                         </div>
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label fw-bold small text-muted">
//                                             <FaBuilding className="me-1" /> Company (Optional)
//                                         </label>
//                                         <input
//                                             type="text"
//                                             className="form-control rounded-3"
//                                             name="companyname"
//                                             value={formData.companyname}
//                                             onChange={handleInputChange}
//                                             placeholder="Your Company Name"
//                                         />
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label fw-bold small text-muted">
//                                             <FaMapMarkerAlt className="me-1" /> Address Line 1 <span className="text-danger">*</span>
//                                         </label>
//                                         <input
//                                             type="text"
//                                             className={`form-control rounded-3 ${errors.address1 ? 'is-invalid' : ''}`}
//                                             name="address1"
//                                             value={formData.address1}
//                                             onChange={handleInputChange}
//                                             placeholder="123 Main Street"
//                                         />
//                                         {errors.address1 && <div className="invalid-feedback">{errors.address1}</div>}
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label fw-bold small text-muted">
//                                             Address Line 2 (Optional)
//                                         </label>
//                                         <input
//                                             type="text"
//                                             className="form-control rounded-3"
//                                             name="address2"
//                                             value={formData.address2}
//                                             onChange={handleInputChange}
//                                             placeholder="Apartment, Suite, etc."
//                                         />
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label fw-bold small text-muted">
//                                             <FaGlobe className="me-1" /> Country <span className="text-danger">*</span>
//                                         </label>
//                                         <select
//                                             className="form-select rounded-3"
//                                             name="country"
//                                             value={formData.country}
//                                             onChange={handleInputChange}
//                                             disabled={loadingLocationData}
//                                         >
//                                             <option value="">Select Country</option>
//                                             {countries.map((country) => (
//                                                 <option key={country.isoCode} value={country.isoCode}>
//                                                     {country.name}
//                                                 </option>
//                                             ))}
//                                         </select>
//                                     </div>

//                                     <div className="row g-3 mb-3">
//                                         <div className="col-md-4">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 State <span className="text-danger">*</span>
//                                             </label>
//                                             <select
//                                                 className={`form-select rounded-3 ${errors.state ? 'is-invalid' : ''}`}
//                                                 name="state"
//                                                 value={formData.state}
//                                                 onChange={handleInputChange}
//                                                 disabled={loadingLocationData || states.length === 0}
//                                             >
//                                                 <option value="">Select State</option>
//                                                 {states.map((state) => (
//                                                     <option key={state.isoCode || state.name} value={state.name}>
//                                                         {state.name}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                             {errors.state && <div className="invalid-feedback">{errors.state}</div>}
//                                         </div>

//                                         <div className="col-md-4">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 City <span className="text-danger">*</span>
//                                             </label>
//                                             <select
//                                                 className={`form-select rounded-3 ${errors.city ? 'is-invalid' : ''}`}
//                                                 name="city"
//                                                 value={formData.city}
//                                                 onChange={handleInputChange}
//                                                 disabled={loadingLocationData || cities.length === 0}
//                                             >
//                                                 <option value="">Select City</option>
//                                                 {cities.map((city) => (
//                                                     <option key={city.name} value={city.name}>
//                                                         {city.name}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                             {errors.city && <div className="invalid-feedback">{errors.city}</div>}
//                                         </div>

//                                         <div className="col-md-4">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 ZIP Code <span className="text-danger">*</span>
//                                             </label>
//                                             <input
//                                                 type="text"
//                                                 className={`form-control rounded-3 ${errors.postcode ? 'is-invalid' : ''}`}
//                                                 name="postcode"
//                                                 value={formData.postcode}
//                                                 onChange={handleInputChange}
//                                                 placeholder="400001"
//                                             />
//                                             {errors.postcode && <div className="invalid-feedback">{errors.postcode}</div>}
//                                         </div>
//                                     </div>

//                                     <div className="gst-toggle-wrapper">
//                                         <div className="form-check">
//                                             <input
//                                                 type="checkbox"
//                                                 className="form-check-input"
//                                                 id="is_gst_registered"
//                                                 name="is_gst_registered"
//                                                 checked={formData.is_gst_registered}
//                                                 onChange={handleInputChange}
//                                             />
//                                             <label className="form-check-label fw-bold" htmlFor="is_gst_registered">
//                                                 <FaFileAlt className="me-2 text-success" />
//                                                 GST Registered
//                                             </label>
//                                         </div>
//                                     </div>

//                                     {formData.is_gst_registered && (
//                                         <div className="mb-3">
//                                             <label className="form-label fw-bold small text-muted">
//                                                 <FaIdCard className="me-1" /> GST/Tax ID <span className="text-danger">*</span>
//                                                 <span className="tooltip-icon" title="Enter your GSTIN or Tax Identification Number (e.g., 22AAAAA0000A1Z5)">
//                                                     <FaInfoCircle size={14} />
//                                                 </span>
//                                             </label>
//                                             <div className="gst-input-wrapper">
//                                                 <input
//                                                     type="text"
//                                                     className={`form-control rounded-3 ${errors.gst_tax_id ? 'is-invalid' : ''}`}
//                                                     name="gst_tax_id"
//                                                     value={formData.gst_tax_id}
//                                                     onChange={handleInputChange}
//                                                     placeholder="22AAAAA0000A1Z5 (GSTIN)"
//                                                     style={{ textTransform: 'uppercase' }}
//                                                 />
//                                                 <span className="gst-icon">🔑</span>
//                                             </div>
//                                             {errors.gst_tax_id && <div className="invalid-feedback">{errors.gst_tax_id}</div>}
//                                             <div className="field-note">
//                                                 <FaInfoCircle className="me-1" />
//                                                 Please enter your valid GSTIN for GST-compliant invoicing.
//                                             </div>
//                                         </div>
//                                     )}

//                                     {errors.submit && (
//                                         <div className="alert alert-danger rounded-4 d-flex align-items-center gap-2">
//                                             <FaExclamationTriangle />
//                                             <span>{errors.submit}</span>
//                                         </div>
//                                     )}

//                                     <button
//                                         type="submit"
//                                         className="checkout-btn"
//                                         disabled={submitting || !razorpayLoaded || updatingClient || fetchingCredit}
//                                     >
//                                         {submitting ? (
//                                             <><FaSpinner className="spin-icon me-2" /> Processing Payment...</>
//                                         ) : updatingClient ? (
//                                             <><div className="loading-spinner-small"></div> Updating Profile...</>
//                                         ) : fetchingCredit ? (
//                                             <><div className="loading-spinner-small"></div> Checking Balance...</>
//                                         ) : paymentMethod === 'credit_full' && creditBalance >= totalAmount ? (
//                                             <><FaCheckCircle className="me-2" /> Confirm with Credit</>
//                                         ) : paymentMethod === 'credit_mixed' && creditBalance > 0 ? (
//                                             <><FaWallet className="me-2" /> Pay ₹{remainingAmount.toFixed(2)} with Razorpay</>
//                                         ) : (
//                                             <><FaCreditCard className="me-2" /> Pay ₹{totalAmount.toFixed(2)} with Razorpay</>
//                                         )}
//                                     </button>
//                                 </form>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="col-lg-5">
//                         <div className="card border-0 shadow-sm rounded-4 sticky-top" style={{ top: '20px' }}>
//                             <div className="card-body p-4 p-lg-5">
//                                 <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
//                                     <FaCheckCircle className="text-success" /> Order Summary
//                                 </h5>

//                                 <div className="bg-light rounded-4 p-3 mb-3">
//                                     <div className="d-flex justify-content-between align-items-center">
//                                         <div>
//                                             <div className="fw-bold">{productName}</div>
//                                             <small className="text-muted">{productType}</small>
//                                             {formData.is_gst_registered && (
//                                                 <div className="mt-1">
//                                                     <span className="badge bg-success">
//                                                         <FaFileAlt className="me-1" /> GST Registered
//                                                     </span>
//                                                 </div>
//                                             )}
//                                         </div>
//                                         <div className="text-end">
//                                             <div className="fw-bold text-primary">
//                                                 ₹{totalAmount.toFixed(2)}
//                                             </div>
//                                             <small className="text-muted">{selectedPeriod.period}</small>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="d-flex justify-content-between mb-2">
//                                     <span>Subtotal:</span>
//                                     <span className="fw-bold">₹{pricing.subtotal.toFixed(2)}</span>
//                                 </div>
//                                 <div className="d-flex justify-content-between small mb-2">
//                                     <span className="text-muted">GST @ {pricing.gstRate}%:</span>
//                                     <span className="text-muted">
//                                         ₹{(pricing.cgstAmount + pricing.sgstAmount).toFixed(2)}
//                                     </span>
//                                 </div>

//                                 <hr />

//                                 <div className="d-flex justify-content-between align-items-center">
//                                     <span className="fw-bold fs-5">Total:</span>
//                                     <span className="fw-bold text-primary fs-3">₹{totalAmount.toFixed(2)}</span>
//                                 </div>

//                                 {/* Credit Applied Summary */}
//                                 {paymentMethod !== 'razorpay' && creditBalance > 0 && (
//                                     <div className="mt-3 p-3 bg-success bg-opacity-10 rounded-4">
//                                         <div className="d-flex justify-content-between mb-1">
//                                             <span className="text-success">Credit Applied:</span>
//                                             <span className="text-success fw-bold">
//                                                 - ₹{paymentMethod === 'credit_full' ? totalAmount.toFixed(2) : creditBalance.toFixed(2)}
//                                             </span>
//                                         </div>
//                                         {paymentMethod === 'credit_mixed' && creditBalance < totalAmount && (
//                                             <div className="d-flex justify-content-between">
//                                                 <span className="text-primary">Razorpay Payment:</span>
//                                                 <span className="text-primary fw-bold">
//                                                     ₹{(totalAmount - creditBalance).toFixed(2)}
//                                                 </span>
//                                             </div>
//                                         )}
//                                         {paymentMethod === 'credit_full' && creditBalance >= totalAmount && (
//                                             <div className="d-flex justify-content-between">
//                                                 <span className="text-success">Fully Paid by Credit</span>
//                                                 <span className="text-success fw-bold">✅</span>
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}

//                                 <div className="mt-3 p-3 bg-success bg-opacity-10 rounded-4">
//                                     <div className="d-flex align-items-center gap-2 text-success">
//                                         <FaShieldAlt />
//                                         <small className="fw-bold">Secure Payment • 7-Day Money-Back Guarantee</small>
//                                     </div>
//                                     {formData.is_gst_registered && formData.gst_tax_id && (
//                                         <div className="d-flex align-items-center gap-2 text-success mt-2">
//                                             <FaIdCard />
//                                             <small className="fw-bold">
//                                                 GST Invoice will be provided with GSTIN: {formData.gst_tax_id}
//                                             </small>
//                                         </div>
//                                     )}
//                                 </div>

//                                 <div className="mt-3">
//                                     <div className="d-flex align-items-center gap-2 text-muted small">
//                                         <FaCalendar />
//                                         <span>Delivery: Instant Setup</span>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default CheckoutPage;





"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "../../utils/token";
import {
    FaArrowLeft,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaShieldAlt,
    FaCheckCircle,
    FaSpinner,
    FaBuilding,
    FaMapMarkerAlt,
    FaGlobe,
    FaExclamationTriangle,
    FaWallet,
    FaCalendar,
    FaIdCard,
    FaInfoCircle,
    FaFileAlt,
    FaEdit,
    FaCreditCard,
    FaDollarSign,
    FaSyncAlt,
} from "react-icons/fa";
import LoadingPage from "../../Components/LoadingPage";
import { Country, State, City } from 'country-state-city';
import Cookies from "js-cookie";

const CheckoutPage = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [orderData, setOrderData] = useState(null);
    const [user, setUser] = useState(null);
    const [razorpayLoaded, setRazorpayLoaded] = useState(false);
    const [isGstRegistered, setIsGstRegistered] = useState(false);
    const [updatingClient, setUpdatingClient] = useState(false);
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const [loadingLocationData, setLoadingLocationData] = useState(true);

    const [hostname] = useState(
        () => `service-${globalThis.crypto.randomUUID().split("-")[0]}`
    );

    // Credit balance states
    const [creditBalance, setCreditBalance] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState('razorpay');
    const [useCreditBalance, setUseCreditBalance] = useState(false);
    const [remainingAmount, setRemainingAmount] = useState(0);
    const [fetchingCredit, setFetchingCredit] = useState(false);

    // ⭐ AutoPay state
    const [enableAutoPay, setEnableAutoPay] = useState(false);

    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        phonenumber: '',
        companyname: '',
        address1: '',
        address2: '',
        city: '',
        state: '',
        postcode: '',
        country: 'IN',
        notes: '',
        gst_tax_id: '',
        is_gst_registered: false,
        tax_id: ''
    });

    const [errors, setErrors] = useState({});
    const [originalUserData, setOriginalUserData] = useState(null);

    // =====================================================
    // ✅ Main initialization
    // =====================================================
    useEffect(() => {
        const init = async () => {
            setLoadingLocationData(true);

            const allCountries = Country.getAllCountries();
            setCountries(allCountries);
            console.log('📍 Countries loaded:', allCountries.length);

            await loadUserFromAPI();

            loadCheckoutData();
            loadRazorpayScript();

            await loadLocationDataAfterUser();

            setLoadingLocationData(false);
            setLoading(false);
        };
        init();
    }, []);

    useEffect(() => {
        if (orderData && user) {
            fetchCreditBalance();
        }
    }, [orderData, user]);

    useEffect(() => {
        if (orderData && creditBalance > 0) {
            const total = orderData?.display?.pricing?.totalAmount || 0;
            if (paymentMethod === 'credit_mixed') {
                const remaining = Math.max(0, total - creditBalance);
                setRemainingAmount(remaining);
                setUseCreditBalance(true);
            } else if (paymentMethod === 'credit_full') {
                setRemainingAmount(0);
                setUseCreditBalance(true);
            } else {
                setRemainingAmount(total);
                setUseCreditBalance(false);
            }
        }
    }, [paymentMethod, creditBalance, orderData]);

    const loadCheckoutData = () => {
        const data = sessionStorage.getItem('checkoutData');
        if (data) {
            try {
                const parsed = JSON.parse(data);
                console.log('📦 Checkout data loaded:', parsed);
                setOrderData(parsed);

                if (parsed.billing) {
                    setFormData(prev => {
                        const updated = { ...prev };
                        Object.keys(parsed.billing).forEach(key => {
                            if (parsed.billing[key] && !prev[key]) {
                                updated[key] = parsed.billing[key];
                            }
                        });
                        return updated;
                    });
                }
            } catch (e) {
                console.error('Failed to parse checkout data:', e);
            }
        }
    };

    const loadRazorpayScript = () => {
        if (typeof window !== 'undefined' && !window.Razorpay) {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.async = true;
            script.onload = () => {
                console.log('✅ Razorpay script loaded');
                setRazorpayLoaded(true);
            };
            script.onerror = () => {
                console.error('❌ Failed to load Razorpay script');
                setRazorpayLoaded(false);
            };
            document.body.appendChild(script);
        } else if (typeof window !== 'undefined' && window.Razorpay) {
            console.log('✅ Razorpay already loaded');
            setRazorpayLoaded(true);
        }
    };

    const fetchCreditBalance = async () => {
        setFetchingCredit(true);
        try {
            const userData = getCurrentUser();
            if (!userData) return;

            const clientId = userData.whmcs_client_id || userData.id;

            if (!clientId) {
                console.warn('No client ID found for credit balance fetch');
                return;
            }

            console.log('📡 Fetching credit balance for client:', clientId);

            const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/client/${clientId}`);

            if (response.ok) {
                const result = await response.json();
                if (result.success && result.data) {
                    const credit = parseFloat(result.data.credit) || 0;
                    setCreditBalance(credit);
                    console.log('✅ Credit balance fetched:', credit);

                    const total = orderData?.display?.pricing?.totalAmount || 0;
                    if (credit > 0) {
                        if (credit >= total) {
                            setPaymentMethod('credit_full');
                            setRemainingAmount(0);
                            setUseCreditBalance(true);
                        } else {
                            setPaymentMethod('credit_mixed');
                            setRemainingAmount(total - credit);
                            setUseCreditBalance(true);
                        }
                    } else {
                        setPaymentMethod('razorpay');
                        setRemainingAmount(total);
                        setUseCreditBalance(false);
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching credit balance:', error);
        } finally {
            setFetchingCredit(false);
        }
    };

    const loadUserFromAPI = async () => {
        const userData = getCurrentUser();
        if (!userData) {
            router.push("/auth");
            return;
        }
        setUser(userData);

        try {
            const clientId = userData.whmcs_client_id || userData.id;

            if (clientId) {
                const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/client/${clientId}`);

                if (response.ok) {
                    const result = await response.json();

                    if (result.success && result.data) {
                        const client = result.data;

                        const cleanValue = (value) => (value && value !== 'N/A') ? value : '';

                        const completeUserData = {
                            id: userData.id,
                            email: client.email || userData.email,
                            firstname: client.firstname || userData.firstname,
                            lastname: client.lastname || userData.lastname,
                            business_name: client.companyname || userData.business_name || "",
                            mobile: client.phonenumber || userData.mobile || "",
                            phonenumber: client.phonenumber || userData.mobile || "",
                            whmcs_client_id: client.id || userData.whmcs_client_id || userData.id,
                            companyname: client.companyname || "",
                            address1: cleanValue(client.address1) || "",
                            address2: cleanValue(client.address2) || "",
                            city: cleanValue(client.city) || "",
                            state: cleanValue(client.state) || "",
                            postcode: (client.postcode && client.postcode !== '00000') ? client.postcode : "",
                            country: client.country || "IN",
                            gst_tax_id: client.tax_id || "",
                            tax_id: client.tax_id || "",
                            is_gst_registered: client.tax_id ? true : false,
                            credit: parseFloat(client.credit) || 0
                        };

                        if (completeUserData.credit > 0) {
                            setCreditBalance(completeUserData.credit);
                        }

                        Cookies.set('user', JSON.stringify(completeUserData), { expires: 7 });

                        setFormData({
                            firstname: completeUserData.firstname || '',
                            lastname: completeUserData.lastname || '',
                            email: completeUserData.email || '',
                            phonenumber: completeUserData.phonenumber || '',
                            companyname: completeUserData.companyname || '',
                            address1: completeUserData.address1 || '',
                            address2: completeUserData.address2 || '',
                            city: completeUserData.city || '',
                            state: completeUserData.state || '',
                            postcode: completeUserData.postcode || '',
                            country: completeUserData.country || 'IN',
                            notes: '',
                            gst_tax_id: completeUserData.tax_id || '',
                            is_gst_registered: completeUserData.tax_id ? true : false,
                            tax_id: completeUserData.tax_id || ''
                        });

                        if (completeUserData.tax_id) {
                            setIsGstRegistered(true);
                        }

                        setOriginalUserData(completeUserData);
                        localStorage.removeItem('billingDetails');
                    }
                } else {
                    loadUserFromCookie(userData);
                }
            }
        } catch (error) {
            console.error('Error fetching client data:', error);
            loadUserFromCookie(userData);
        }
    };

    const loadUserFromCookie = (userData) => {
        const userCookie = Cookies.get('user');
        if (userCookie) {
            try {
                const userFromCookie = JSON.parse(userCookie);
                if (userFromCookie.address1 || userFromCookie.city || userFromCookie.state) {
                    setFormData(prev => ({
                        ...prev,
                        firstname: userFromCookie.firstname || prev.firstname,
                        lastname: userFromCookie.lastname || prev.lastname,
                        email: userFromCookie.email || prev.email,
                        phonenumber: userFromCookie.phonenumber || userFromCookie.mobile || prev.phonenumber,
                        companyname: userFromCookie.companyname || userFromCookie.business_name || prev.companyname,
                        address1: userFromCookie.address1 || prev.address1,
                        address2: userFromCookie.address2 || prev.address2,
                        city: userFromCookie.city || prev.city,
                        state: userFromCookie.state || prev.state,
                        postcode: userFromCookie.postcode || prev.postcode,
                        country: userFromCookie.country || prev.country || "IN",
                        gst_tax_id: userFromCookie.gst_tax_id || userFromCookie.tax_id || prev.gst_tax_id || '',
                        tax_id: userFromCookie.gst_tax_id || userFromCookie.tax_id || prev.tax_id || '',
                        is_gst_registered: userFromCookie.is_gst_registered || prev.is_gst_registered || false
                    }));
                    setIsGstRegistered(userFromCookie.is_gst_registered || false);
                    setOriginalUserData(userFromCookie);
                }
            } catch (e) {
                console.error('Error parsing user cookie:', e);
            }
        }
    };

    const loadLocationDataAfterUser = async () => {
        try {
            if (formData.country) {
                const countryStates = State.getStatesOfCountry(formData.country);
                setStates(countryStates);

                if (formData.state && formData.state !== 'N/A' && formData.state !== '') {
                    const foundState = countryStates.find(
                        s => s.name === formData.state || s.isoCode === formData.state
                    );

                    if (foundState) {
                        setFormData(prev => ({ ...prev, state: foundState.name }));

                        const stateCities = City.getCitiesOfState(
                            formData.country,
                            foundState.isoCode
                        );
                        setCities(stateCities);
                    } else {
                        setFormData(prev => ({ ...prev, state: '' }));
                        setCities([]);
                    }
                } else {
                    setCities([]);
                }
            }
        } catch (error) {
            console.error('Error loading location data:', error);
        }
    };

    const hasClientDataChanged = (data) => {
        if (!originalUserData) return true;

        const changes = [];
        if (data.firstname !== originalUserData.firstname) changes.push('firstname');
        if (data.lastname !== originalUserData.lastname) changes.push('lastname');
        if (data.email !== originalUserData.email) changes.push('email');
        if (data.phonenumber !== originalUserData.phonenumber) changes.push('phonenumber');
        if (data.companyname !== originalUserData.companyname) changes.push('companyname');
        if (data.address1 !== originalUserData.address1) changes.push('address1');
        if (data.address2 !== originalUserData.address2) changes.push('address2');
        if (data.city !== originalUserData.city) changes.push('city');
        if (data.state !== originalUserData.state) changes.push('state');
        if (data.postcode !== originalUserData.postcode) changes.push('postcode');
        if (data.country !== originalUserData.country) changes.push('country');

        const currentGst = originalUserData.gst_tax_id || originalUserData.tax_id || '';
        const newGst = data.is_gst_registered ? data.gst_tax_id : '';
        if (currentGst !== newGst) changes.push('gst_tax_id');
        if (data.is_gst_registered !== originalUserData.is_gst_registered) changes.push('is_gst_registered');

        return changes.length > 0;
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'checkbox' ? checked : value;

        if (name === 'state') {
            const selectedState = states.find(s => s.name === val || s.isoCode === val);
            const stateName = selectedState?.name || val;
            const stateCode = selectedState?.isoCode || val;

            setFormData(prev => ({ ...prev, state: stateName, city: '' }));

            if (stateCode && formData.country) {
                const stateCities = City.getCitiesOfState(formData.country, stateCode);
                setCities(stateCities);
            } else {
                setCities([]);
            }
        }
        else if (name === 'country') {
            const countryStates = State.getStatesOfCountry(val);
            setStates(countryStates);
            setFormData(prev => ({ ...prev, country: val, state: '', city: '' }));
            setCities([]);
        }
        else if (name === 'is_gst_registered') {
            setIsGstRegistered(checked);
            if (!checked) {
                setFormData(prev => ({ ...prev, is_gst_registered: false, gst_tax_id: '', tax_id: '' }));
            } else {
                setFormData(prev => ({ ...prev, is_gst_registered: true }));
            }
        }
        else {
            setFormData(prev => ({ ...prev, [name]: val }));
        }

        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
        localStorage.setItem('billingDetails', JSON.stringify({ ...formData, [name]: val }));
    };

    // ⭐ Handle payment method change — also disables AutoPay if switching away from Razorpay
    const handlePaymentMethodChange = (method) => {
        setPaymentMethod(method);
        const total = orderData?.display?.pricing?.totalAmount || 0;

        // If fully credit-paid, AutoPay cannot work → reset
        if (method === 'credit_full') {
            setEnableAutoPay(false);
        }

        if (method === 'credit_mixed') {
            const remaining = Math.max(0, total - creditBalance);
            setRemainingAmount(remaining);
            setUseCreditBalance(true);
        } else if (method === 'credit_full') {
            setRemainingAmount(0);
            setUseCreditBalance(true);
        } else {
            setRemainingAmount(total);
            setUseCreditBalance(false);
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstname.trim()) newErrors.firstname = 'First name is required';
        if (!formData.lastname.trim()) newErrors.lastname = 'Last name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
        if (!formData.phonenumber.trim()) newErrors.phonenumber = 'Phone number is required';
        if (!formData.address1.trim()) newErrors.address1 = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state.trim()) newErrors.state = 'State is required';
        if (!formData.postcode.trim()) newErrors.postcode = 'ZIP code is required';

        if (formData.is_gst_registered && !formData.gst_tax_id.trim()) {
            newErrors.gst_tax_id = 'GST/Tax ID is required for registered businesses';
        } else if (formData.is_gst_registered && formData.gst_tax_id.trim()) {
            if (formData.country === 'IN' && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gst_tax_id.trim().toUpperCase())) {
                newErrors.gst_tax_id = 'Please enter a valid GSTIN (e.g., 22AAAAA0000A1Z5)';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const updateWhmcsClient = async (data) => {
        if (!hasClientDataChanged(data)) return true;

        setUpdatingClient(true);
        try {
            const clientId = user.whmcs_client_id || user.id;
            if (!clientId) throw new Error('Client ID not found');

            const updateData = {
                firstname: data.firstname,
                lastname: data.lastname,
                email: data.email,
                phonenumber: data.phonenumber,
                companyname: data.companyname || "",
                address1: data.address1 || "N/A",
                address2: data.address2 || "",
                city: data.city || "N/A",
                state: data.state || "N/A",
                postcode: data.postcode || "00000",
                country: data.country,
                tax_id: data.is_gst_registered ? data.gst_tax_id : "",
                gst_tax_id: data.is_gst_registered ? data.gst_tax_id : "",
                is_gst_registered: data.is_gst_registered
            };

            const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/client/${clientId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updateData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to update client information');
            }

            const result = await response.json();
            if (result.success) {
                const userCookie = Cookies.get('user');
                if (userCookie) {
                    const userData = JSON.parse(userCookie);
                    const updatedUserData = {
                        ...userData,
                        firstname: data.firstname,
                        lastname: data.lastname,
                        email: data.email,
                        phonenumber: data.phonenumber,
                        companyname: data.companyname || "",
                        address1: data.address1 || "N/A",
                        address2: data.address2 || "",
                        city: data.city || "N/A",
                        state: data.state || "N/A",
                        postcode: data.postcode || "00000",
                        country: data.country,
                        business_name: data.companyname || "",
                        gst_tax_id: data.is_gst_registered ? data.gst_tax_id : "",
                        tax_id: data.is_gst_registered ? data.gst_tax_id : "",
                        is_gst_registered: data.is_gst_registered
                    };
                    Cookies.set('user', JSON.stringify(updatedUserData), { expires: 7 });
                    setOriginalUserData(updatedUserData);
                }
                localStorage.setItem('billingDetails', JSON.stringify(data));
                return true;
            } else {
                throw new Error(result.message || 'Failed to update client');
            }
        } catch (error) {
            console.error('Error updating WHMCS client:', error);
            throw error;
        } finally {
            setUpdatingClient(false);
        }
    };

    // =====================================================
    // ⭐ AutoPay helpers
    // =====================================================

    // Recurring-friendly billing cycles
    const RECURRING_CYCLES = ['monthly', 'quarterly', 'semiannually', 'annually', 'biennially', 'triennially'];

    // Is the current product a recurring one?
    const isRecurringProduct = () => {
        if (!orderData) return false;
        const cycle = orderData.payload?.billingcycle;
        const cycleStr = Array.isArray(cycle) ? cycle[0] : cycle;
        return RECURRING_CYCLES.includes(String(cycleStr || '').toLowerCase());
    };

    // Should the AutoPay section be visible?
    // Visible when product is recurring AND user is NOT paying fully by credit
    const showAutoPaySection = () => {
        if (!orderData) return false;
        if (!isRecurringProduct()) return false;
        // Hidden only when fully covered by credit — no Razorpay involved
        if (paymentMethod === 'credit_full' && creditBalance >= (orderData?.display?.pricing?.totalAmount || 0)) {
            return false;
        }
        return true;
    };

    // Can AutoPay actually be enabled right now?
    const canEnableAutoPay = () => {
        if (!showAutoPaySection()) return false;
        // Must involve a Razorpay payment (mixed or full razorpay)
        return paymentMethod === 'razorpay' || paymentMethod === 'credit_mixed';
    };

    // ⭐ Auto-disable if user changes to a state where AutoPay is invalid
    useEffect(() => {
        if (enableAutoPay && !canEnableAutoPay()) {
            setEnableAutoPay(false);
        }
    }, [paymentMethod, creditBalance, orderData]);

    // =====================================================
    // ⭐ ORDER + PAYMENT
    // =====================================================
    const createOrderAndPayment = async () => {
        if (!validateForm()) return;

        // Guard: AutoPay requested but not allowed
        if (enableAutoPay && !canEnableAutoPay()) {
            setErrors({ submit: 'AutoPay is not available for the selected payment method.' });
            return;
        }

        setSubmitting(true);
        setErrors({});

        try {
            try {
                await updateWhmcsClient(formData);
            } catch (updateError) {
                console.warn('Client update warning:', updateError);
            }

            const { display, payload } = orderData;
            const totalAmount = display.pricing.totalAmount;

            let amountToPay = totalAmount;
            let useCredit = false;
            let creditAmount = 0;

            if (paymentMethod === 'credit_full' && creditBalance >= totalAmount) {
                amountToPay = 0;
                useCredit = true;
                creditAmount = totalAmount;
            } else if (paymentMethod === 'credit_mixed' && creditBalance > 0) {
                amountToPay = Math.max(0, totalAmount - creditBalance);
                useCredit = true;
                creditAmount = Math.min(creditBalance, totalAmount);
            } else {
                amountToPay = totalAmount;
                useCredit = false;
                creditAmount = 0;
            }

            const orderPayload = {
                clientid: user.whmcs_client_id,
                paymentmethod: amountToPay === 0 ? "credit" : "razorpay",
                pid: payload.pid,
                billingcycle: payload.billingcycle,
                hostname: hostname,
                qty: payload.qty,
                domain: payload.domain || [""],
                configoptions: payload.configoptions,
                customfields: payload.customfields,
                priceoverride: payload.priceoverride,
                firstname: formData.firstname,
                lastname: formData.lastname,
                email: formData.email,
                phonenumber: formData.phonenumber,
                companyname: formData.companyname || "",
                address1: formData.address1 || "N/A",
                address2: formData.address2 || "",
                city: formData.city || "N/A",
                state: formData.state || "N/A",
                postcode: formData.postcode || "00000",
                country: formData.country,
                notes: formData.notes || "",
                gst_tax_id: formData.is_gst_registered ? formData.gst_tax_id : "",
                is_gst_registered: formData.is_gst_registered,
                tax_id: formData.is_gst_registered ? formData.gst_tax_id : "",
                productName: payload.productName,
                productType: payload.productType,
                amount: amountToPay,
                basePrice: display.pricing.basePrice,
                configTotal: display.pricing.configTotal,
                subtotal: display.pricing.subtotal,
                cgstAmount: display.pricing.cgstAmount,
                sgstAmount: display.pricing.sgstAmount,
                gstRate: display.pricing.gstRate,
                currency: display.pricing.currency || 'INR',
                use_credit: useCredit,
                credit_amount: creditAmount,
                original_amount: totalAmount,
            };

            const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
            if (!razorpayKey || razorpayKey.includes('XXXXXXXXXXXXXXXX')) {
                setErrors({ submit: 'Payment configuration error. Please contact support.' });
                setSubmitting(false);
                return;
            }

            if (typeof window === 'undefined' || !window.Razorpay) {
                setErrors({ submit: 'Payment gateway is loading. Please refresh and try again.' });
                setSubmitting(false);
                return;
            }

            // =====================================================
            // 🅰️ AUTOPAY FLOW
            // =====================================================
            if (enableAutoPay && canEnableAutoPay()) {
                console.log('🔁 AutoPay flow');

                const autoPayResponse = await fetch(
                    'https://api.hyperscales.in/api/whmcs/create-autopay',
                    {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(orderPayload),
                    }
                );

                const autoPayResult = await autoPayResponse.json();
                console.log('📥 AutoPay response:', autoPayResult);

                if (!autoPayResult.success || !autoPayResult.data?.razorpay?.subscriptionId) {
                    throw new Error(autoPayResult.message || 'Failed to create AutoPay subscription');
                }

                const { razorpay } = autoPayResult.data;

                const razorpayOptions = {
                    key: razorpayKey,
                    subscription_id: razorpay.subscriptionId,
                    name: 'Hyperscale Cloud',
                    description: `AutoPay: ${display.productName} (${payload.billingcycle})`,
                    prefill: {
                        name: `${formData.firstname} ${formData.lastname}`,
                        email: formData.email,
                        contact: formData.phonenumber,
                    },
                    notes: {
                        transactionId: autoPayResult.data.transactionId,
                        whmcsOrderId: autoPayResult.data.whmcs.orderId,
                        whmcsInvoiceId: autoPayResult.data.whmcs.invoiceId,
                        auto_pay: 'Yes',
                    },
                    theme: { color: '#28a745' },
                    modal: {
                        ondismiss: () => {
                            console.log('⚠️ AutoPay modal closed by user');
                            setSubmitting(false);
                        },
                    },
                    handler: async function (response) {
                        console.log('✅ AutoPay mandate authorized:', response);

                        try {
                            await fetch(
                                'https://api.hyperscales.in/api/whmcs/verify-autopay',
                                {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        razorpay_subscription_id:
                                            response.razorpay_subscription_id ||
                                            razorpay.subscriptionId,
                                        razorpay_payment_id: response.razorpay_payment_id,
                                        razorpay_signature: response.razorpay_signature,
                                    }),
                                }
                            );
                        } catch (verifyErr) {
                            console.warn('AutoPay verify warning:', verifyErr);
                        }

                        localStorage.removeItem('cartItems');
                        localStorage.removeItem('cartItem');
                        sessionStorage.removeItem('checkoutData');
                        router.push('/order');
                    },
                };

                const rzp = new window.Razorpay(razorpayOptions);
                rzp.on('payment.failed', function (response) {
                    console.error('❌ AutoPay failed:', response);
                    setErrors({
                        submit: response.error?.description || 'AutoPay authorization failed. Please try again.',
                    });
                    setSubmitting(false);
                });
                rzp.open();
                return;
            }

            // =====================================================
            // 🅱️ NORMAL FLOW
            // =====================================================
            console.log('📤 Sending to backend (normal):', orderPayload);

            const orderResponse = await fetch(
                'https://prodapi.hyperscales.in/api/whmcs/create-order',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(orderPayload),
                }
            );

            const orderResult = await orderResponse.json();

            if (!orderResult.success) {
                throw new Error(orderResult.message || 'Failed to create order');
            }

            const { order } = orderResult.data;

            if (amountToPay === 0) {
                localStorage.removeItem('cartItems');
                localStorage.removeItem('cartItem');
                sessionStorage.removeItem('checkoutData');
                router.push('/order');
                return;
            }

            if (!order.razorpay || !order.razorpay.orderId) {
                throw new Error('Payment initialization failed. Please try again.');
            }

            localStorage.setItem('billingDetails', JSON.stringify(formData));

            const razorpayOptions = {
                key: razorpayKey,
                amount: Math.round(amountToPay * 100),
                currency: display.pricing.currency || 'INR',
                name: 'Hyperscale Cloud',
                description: `Order #${order.whmcs.orderId} - ${display.productName}`,
                order_id: order.razorpay.orderId,
                prefill: {
                    name: `${formData.firstname} ${formData.lastname}`,
                    email: formData.email,
                    contact: formData.phonenumber,
                },
                notes: {
                    orderId: order.whmcs.orderId,
                    invoiceId: order.whmcs.invoiceId,
                    productName: display.productName,
                    gst_tax_id: formData.is_gst_registered ? formData.gst_tax_id : 'N/A',
                    is_gst_registered: formData.is_gst_registered ? 'Yes' : 'No',
                    use_credit: useCredit ? 'Yes' : 'No',
                    credit_amount: creditAmount.toString(),
                    original_amount: totalAmount.toString(),
                },
                theme: { color: '#28a745' },
                modal: {
                    ondismiss: () => {
                        setSubmitting(false);
                    }
                },
                handler: async function (response) {
                    try {
                        const verifyPayload = {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            whmcs_order_id: order.whmcs.orderId,
                            whmcs_invoice_id: order.whmcs.invoiceId,
                            amount: amountToPay,
                            gst_tax_id: formData.is_gst_registered ? formData.gst_tax_id : "",
                            is_gst_registered: formData.is_gst_registered,
                            use_credit: useCredit,
                            credit_amount: creditAmount,
                            original_amount: totalAmount
                        };

                        const verifyResponse = await fetch('https://prodapi.hyperscales.in/api/whmcs/verify-payment', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(verifyPayload),
                        });

                        const verifyResult = await verifyResponse.json();

                        if (verifyResult.success) {
                            localStorage.removeItem('cartItems');
                            localStorage.removeItem('cartItem');
                            sessionStorage.removeItem('checkoutData');
                            router.push(`/order`);
                        } else {
                            setErrors({
                                submit: verifyResult.message || 'Payment verification failed. Please contact support.'
                            });
                            setSubmitting(false);
                        }
                    } catch (error) {
                        setErrors({
                            submit: error.message || 'Payment processing failed. Please contact support.'
                        });
                        setSubmitting(false);
                    }
                }
            };

            const razorpay = new window.Razorpay(razorpayOptions);
            razorpay.on('payment.failed', function (response) {
                setErrors({
                    submit: response.error.description || 'Payment failed. Please try again.'
                });
                setSubmitting(false);
            });
            razorpay.open();

        } catch (error) {
            console.error('❌ Order creation error:', error);
            setErrors({
                submit: error.message || 'Failed to initiate payment. Please try again.'
            });
            setSubmitting(false);
        }
    };

    const goBack = () => router.back();

    if (loading) return <LoadingPage />;

    if (!orderData) {
        return (
            <div className="container py-5">
                <div className="text-center py-5">
                    <div className="display-1 text-muted mb-3">📋</div>
                    <h3 className="text-muted">No order data found</h3>
                    <p className="text-muted">Please add items to your cart first.</p>
                    <button className="btn btn-primary mt-3" onClick={() => router.push('/')}>
                        Browse Products
                    </button>
                </div>
            </div>
        );
    }

    const { display, payload } = orderData;
    const { productName, productType, selectedPeriod, pricing } = display;
    const totalAmount = pricing.totalAmount;

    return (
        <div className="checkout-page" style={{ background: '#f5f7fa', minHeight: '100vh' }}>
            <style jsx>{`
                .checkout-btn {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    border: none;
                    border-radius: 12px;
                    padding: 16px;
                    font-weight: 700;
                    font-size: 18px;
                    transition: all 0.3s ease;
                    color: white;
                    width: 100%;
                }
                .checkout-btn:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 30px rgba(40, 167, 69, 0.3);
                }
                .checkout-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }
                .spin-icon { animation: spin 1s linear infinite; }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .gst-input-wrapper { position: relative; }
                .gst-input-wrapper .form-control { padding-right: 45px; }
                .gst-input-wrapper .gst-icon {
                    position: absolute;
                    right: 12px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #6c757d;
                }
                .tooltip-icon {
                    cursor: help;
                    color: #6c757d;
                    margin-left: 5px;
                }
                .tooltip-icon:hover { color: #28a745; }
                .field-note {
                    font-size: 12px;
                    color: #6c757d;
                    margin-top: 4px;
                }
                .gst-toggle-wrapper {
                    background: #f8f9fa;
                    padding: 12px 16px;
                    border-radius: 10px;
                    border: 1px solid #e9ecef;
                    margin-bottom: 15px;
                }
                .gst-toggle-wrapper .form-check-input:checked {
                    background-color: #28a745;
                    border-color: #28a745;
                }
                .loading-spinner-small {
                    width: 1rem;
                    height: 1rem;
                    border: 2px solid #f3f3f3;
                    border-top: 2px solid #28a745;
                    border-radius: 50%;
                    animation: spin 0.8s linear infinite;
                    display: inline-block;
                    margin-right: 8px;
                }
                .credit-card-option {
                    border: 2px solid #e9ecef;
                    border-radius: 12px;
                    padding: 12px 16px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .credit-card-option:hover {
                    border-color: #28a745;
                    background: #f8f9fa;
                }
                .credit-card-option.selected {
                    border-color: #28a745;
                    background: #e8f5e9;
                }
                .credit-card-option .check-mark { display: none; }
                .credit-card-option.selected .check-mark { display: inline-block; }

                /* ⭐ AutoPay styles */
                .autopay-wrapper {
                    transition: all 0.2s ease;
                }
                .autopay-wrapper.disabled {
                    opacity: 0.55;
                    pointer-events: none;
                }
                .autopay-checkbox {
                    width: 20px;
                    height: 20px;
                    cursor: pointer;
                }
                .autopay-checkbox:checked {
                    background-color: #28a745;
                    border-color: #28a745;
                }
            `}</style>

            <div className="container py-4">
                <button className="btn btn-outline-secondary rounded-pill px-4 mb-4" onClick={goBack}>
                    <FaArrowLeft className="me-2" /> Back to Cart
                </button>

                <div className="row g-4">
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4 p-lg-5">
                                <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                    <FaUser className="text-primary" /> Billing Details
                                </h3>

                                {creditBalance > 0 && !fetchingCredit && (
                                    <div className="mb-4 p-3 bg-success bg-opacity-10 rounded-4 border border-success border-opacity-25">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-center gap-2">
                                                <FaWallet className="text-success fs-4" />
                                                <div>
                                                    <div className="fw-bold">Credit Balance Available</div>
                                                    <div className="small text-muted">
                                                        ₹{creditBalance.toFixed(2)} available in your account
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <div className="fw-bold text-success fs-5">
                                                    ₹{creditBalance.toFixed(2)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {creditBalance > 0 && (
                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-muted">
                                            <FaCreditCard className="me-1" /> Payment Method
                                        </label>
                                        <div className="d-flex flex-column gap-2">
                                            <div
                                                className={`credit-card-option ${paymentMethod === 'razorpay' ? 'selected' : ''}`}
                                                onClick={() => handlePaymentMethodChange('razorpay')}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="bg-primary bg-opacity-10 p-2 rounded-circle">
                                                            <FaCreditCard className="text-primary" />
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold">Pay Full via Razorpay</div>
                                                            <div className="small text-muted">
                                                                Pay ₹{totalAmount.toFixed(2)} using card, UPI, or netbanking
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="check-mark text-success">
                                                        <FaCheckCircle />
                                                    </div>
                                                </div>
                                            </div>

                                            {creditBalance < totalAmount && (
                                                <div
                                                    className={`credit-card-option ${paymentMethod === 'credit_mixed' ? 'selected' : ''}`}
                                                    onClick={() => handlePaymentMethodChange('credit_mixed')}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div className="d-flex align-items-center justify-content-between">
                                                        <div className="d-flex align-items-center gap-3">
                                                            <div className="bg-success bg-opacity-10 p-2 rounded-circle">
                                                                <FaWallet className="text-success" />
                                                            </div>
                                                            <div>
                                                                <div className="fw-bold">Use Credit + Pay Balance</div>
                                                                <div className="small text-muted">
                                                                    Use ₹{creditBalance.toFixed(2)} credit and pay ₹{(totalAmount - creditBalance).toFixed(2)} via Razorpay
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="check-mark text-success">
                                                            <FaCheckCircle />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {creditBalance >= totalAmount && (
                                                <div
                                                    className={`credit-card-option ${paymentMethod === 'credit_full' ? 'selected' : ''}`}
                                                    onClick={() => handlePaymentMethodChange('credit_full')}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div className="d-flex align-items-center justify-content-between">
                                                        <div className="d-flex align-items-center gap-3">
                                                            <div className="bg-success bg-opacity-10 p-2 rounded-circle">
                                                                <FaCheckCircle className="text-success" />
                                                            </div>
                                                            <div>
                                                                <div className="fw-bold">Pay with Credit Only</div>
                                                                <div className="small text-muted">
                                                                    Cover full amount ₹{totalAmount.toFixed(2)} using your credit balance
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="check-mark text-success">
                                                            <FaCheckCircle />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                <form onSubmit={(e) => { e.preventDefault(); createOrderAndPayment(); }}>
                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted">
                                                First Name <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control rounded-3 ${errors.firstname ? 'is-invalid' : ''}`}
                                                name="firstname"
                                                value={formData.firstname}
                                                onChange={handleInputChange}
                                                placeholder="John"
                                            />
                                            {errors.firstname && <div className="invalid-feedback">{errors.firstname}</div>}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted">
                                                Last Name <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control rounded-3 ${errors.lastname ? 'is-invalid' : ''}`}
                                                name="lastname"
                                                value={formData.lastname}
                                                onChange={handleInputChange}
                                                placeholder="Doe"
                                            />
                                            {errors.lastname && <div className="invalid-feedback">{errors.lastname}</div>}
                                        </div>
                                    </div>

                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted">
                                                <FaEnvelope className="me-1" /> Email <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                placeholder="john@example.com"
                                            />
                                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted">
                                                <FaPhone className="me-1" /> Phone <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                className={`form-control rounded-3 ${errors.phonenumber ? 'is-invalid' : ''}`}
                                                name="phonenumber"
                                                value={formData.phonenumber}
                                                onChange={handleInputChange}
                                                placeholder="+91 98765 43210"
                                            />
                                            {errors.phonenumber && <div className="invalid-feedback">{errors.phonenumber}</div>}
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-muted">
                                            <FaBuilding className="me-1" /> Company (Optional)
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control rounded-3"
                                            name="companyname"
                                            value={formData.companyname}
                                            onChange={handleInputChange}
                                            placeholder="Your Company Name"
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-muted">
                                            <FaMapMarkerAlt className="me-1" /> Address Line 1 <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className={`form-control rounded-3 ${errors.address1 ? 'is-invalid' : ''}`}
                                            name="address1"
                                            value={formData.address1}
                                            onChange={handleInputChange}
                                            placeholder="123 Main Street"
                                        />
                                        {errors.address1 && <div className="invalid-feedback">{errors.address1}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-muted">
                                            Address Line 2 (Optional)
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control rounded-3"
                                            name="address2"
                                            value={formData.address2}
                                            onChange={handleInputChange}
                                            placeholder="Apartment, Suite, etc."
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-muted">
                                            <FaGlobe className="me-1" /> Country <span className="text-danger">*</span>
                                        </label>
                                        <select
                                            className="form-select rounded-3"
                                            name="country"
                                            value={formData.country}
                                            onChange={handleInputChange}
                                            disabled={loadingLocationData}
                                        >
                                            <option value="">Select Country</option>
                                            {countries.map((country) => (
                                                <option key={country.isoCode} value={country.isoCode}>
                                                    {country.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="row g-3 mb-3">
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold small text-muted">
                                                State <span className="text-danger">*</span>
                                            </label>
                                            <select
                                                className={`form-select rounded-3 ${errors.state ? 'is-invalid' : ''}`}
                                                name="state"
                                                value={formData.state}
                                                onChange={handleInputChange}
                                                disabled={loadingLocationData || states.length === 0}
                                            >
                                                <option value="">Select State</option>
                                                {states.map((state) => (
                                                    <option key={state.isoCode || state.name} value={state.name}>
                                                        {state.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold small text-muted">
                                                City <span className="text-danger">*</span>
                                            </label>
                                            <select
                                                className={`form-select rounded-3 ${errors.city ? 'is-invalid' : ''}`}
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                disabled={loadingLocationData || cities.length === 0}
                                            >
                                                <option value="">Select City</option>
                                                {cities.map((city) => (
                                                    <option key={city.name} value={city.name}>
                                                        {city.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold small text-muted">
                                                ZIP Code <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control rounded-3 ${errors.postcode ? 'is-invalid' : ''}`}
                                                name="postcode"
                                                value={formData.postcode}
                                                onChange={handleInputChange}
                                                placeholder="400001"
                                            />
                                            {errors.postcode && <div className="invalid-feedback">{errors.postcode}</div>}
                                        </div>
                                    </div>

                                    {/* ===================================================== */}
                                    {/* ⭐ AUTOPAY SECTION — always visible for recurring products */}
                                    {/* ===================================================== */}
                                    {showAutoPaySection() && (
                                        <div
                                            className={`autopay-wrapper p-3 mb-3 rounded-4 border ${!canEnableAutoPay() ? 'disabled' : ''}`}
                                            style={{
                                                background: enableAutoPay ? '#e8f5e9' : '#f8f9fa',
                                                borderColor: enableAutoPay ? '#28a745' : '#e9ecef',
                                            }}
                                        >
                                            <div className="form-check d-flex align-items-start gap-2">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input mt-1 autopay-checkbox"
                                                    id="enable_autopay"
                                                    checked={enableAutoPay}
                                                    onChange={(e) => setEnableAutoPay(e.target.checked)}
                                                    disabled={!canEnableAutoPay()}
                                                    style={{ cursor: canEnableAutoPay() ? 'pointer' : 'not-allowed' }}
                                                />
                                                <label
                                                    className="form-check-label flex-grow-1"
                                                    htmlFor="enable_autopay"
                                                    style={{ cursor: canEnableAutoPay() ? 'pointer' : 'not-allowed' }}
                                                >
                                                    <div className="fw-bold d-flex align-items-center gap-2">
                                                        <FaSyncAlt className="text-success" />
                                                        Enable AutoPay (Recurring)
                                                        {enableAutoPay && (
                                                            <span className="badge bg-success ms-2">ON</span>
                                                        )}
                                                    </div>
                                                    <div className="small text-muted mt-1">
                                                        Your service will renew automatically. You can cancel anytime from your account.
                                                        <br />
                                                        <strong>Amount:</strong> ₹{totalAmount.toFixed(2)} will be charged every{' '}
                                                        {selectedPeriod?.period || 'cycle'}.
                                                    </div>
                                                </label>
                                            </div>

                                            {/* Reason why AutoPay can't be enabled */}
                                            {!canEnableAutoPay() && (
                                                <div className="alert alert-warning mt-3 mb-0 small rounded-3 d-flex align-items-start gap-2">
                                                    <FaExclamationTriangle className="mt-1" />
                                                    <div>
                                                        AutoPay requires a Razorpay payment. Switch to
                                                        "<strong>Pay Full via Razorpay</strong>" or
                                                        "<strong>Use Credit + Pay Balance</strong>" to enable AutoPay.
                                                    </div>
                                                </div>
                                            )}

                                            {/* Confirmation when enabled */}
                                            {enableAutoPay && canEnableAutoPay() && (
                                                <div className="alert alert-success mt-3 mb-0 small rounded-3 d-flex align-items-start gap-2">
                                                    <FaShieldAlt className="mt-1" />
                                                    <div>
                                                        You'll be redirected to Razorpay to authorize the recurring mandate.
                                                        Your card/UPI will be charged automatically on each renewal date.
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <div className="gst-toggle-wrapper">
                                        <div className="form-check">
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                id="is_gst_registered"
                                                name="is_gst_registered"
                                                checked={formData.is_gst_registered}
                                                onChange={handleInputChange}
                                            />
                                            <label className="form-check-label fw-bold" htmlFor="is_gst_registered">
                                                <FaFileAlt className="me-2 text-success" />
                                                GST Registered
                                            </label>
                                        </div>
                                    </div>

                                    {formData.is_gst_registered && (
                                        <div className="mb-3">
                                            <label className="form-label fw-bold small text-muted">
                                                <FaIdCard className="me-1" /> GST/Tax ID <span className="text-danger">*</span>
                                                <span className="tooltip-icon" title="Enter your GSTIN or Tax Identification Number (e.g., 22AAAAA0000A1Z5)">
                                                    <FaInfoCircle size={14} />
                                                </span>
                                            </label>
                                            <div className="gst-input-wrapper">
                                                <input
                                                    type="text"
                                                    className={`form-control rounded-3 ${errors.gst_tax_id ? 'is-invalid' : ''}`}
                                                    name="gst_tax_id"
                                                    value={formData.gst_tax_id}
                                                    onChange={handleInputChange}
                                                    placeholder="22AAAAA0000A1Z5 (GSTIN)"
                                                    style={{ textTransform: 'uppercase' }}
                                                />
                                                <span className="gst-icon">🔑</span>
                                            </div>
                                            {errors.gst_tax_id && <div className="invalid-feedback">{errors.gst_tax_id}</div>}
                                            <div className="field-note">
                                                <FaInfoCircle className="me-1" />
                                                Please enter your valid GSTIN for GST-compliant invoicing.
                                            </div>
                                        </div>
                                    )}

                                    {errors.submit && (
                                        <div className="alert alert-danger rounded-4 d-flex align-items-center gap-2">
                                            <FaExclamationTriangle />
                                            <span>{errors.submit}</span>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        className="checkout-btn"
                                        disabled={submitting || !razorpayLoaded || updatingClient || fetchingCredit}
                                    >
                                        {submitting ? (
                                            <><FaSpinner className="spin-icon me-2" /> Processing Payment...</>
                                        ) : updatingClient ? (
                                            <><div className="loading-spinner-small"></div> Updating Profile...</>
                                        ) : fetchingCredit ? (
                                            <><div className="loading-spinner-small"></div> Checking Balance...</>
                                        ) : enableAutoPay && canEnableAutoPay() ? (
                                            <><FaSyncAlt className="me-2" /> Enable AutoPay & Pay ₹{totalAmount.toFixed(2)}</>
                                        ) : paymentMethod === 'credit_full' && creditBalance >= totalAmount ? (
                                            <><FaCheckCircle className="me-2" /> Confirm with Credit</>
                                        ) : paymentMethod === 'credit_mixed' && creditBalance > 0 ? (
                                            <><FaWallet className="me-2" /> Pay ₹{remainingAmount.toFixed(2)} with Razorpay</>
                                        ) : (
                                            <><FaCreditCard className="me-2" /> Pay ₹{totalAmount.toFixed(2)} with Razorpay</>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <div className="card border-0 shadow-sm rounded-4 sticky-top" style={{ top: '20px' }}>
                            <div className="card-body p-4 p-lg-5">
                                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                    <FaCheckCircle className="text-success" /> Order Summary
                                </h5>

                                <div className="bg-light rounded-4 p-3 mb-3">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <div className="fw-bold">{productName}</div>
                                            <small className="text-muted">{productType}</small>
                                            {formData.is_gst_registered && (
                                                <div className="mt-1">
                                                    <span className="badge bg-success">
                                                        <FaFileAlt className="me-1" /> GST Registered
                                                    </span>
                                                </div>
                                            )}
                                            {enableAutoPay && canEnableAutoPay() && (
                                                <div className="mt-1">
                                                    <span className="badge bg-success">
                                                        <FaSyncAlt className="me-1" /> AutoPay Enabled
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-end">
                                            <div className="fw-bold text-primary">
                                                ₹{totalAmount.toFixed(2)}
                                            </div>
                                            <small className="text-muted">{selectedPeriod.period}</small>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between mb-2">
                                    <span>Subtotal:</span>
                                    <span className="fw-bold">₹{pricing.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between small mb-2">
                                    <span className="text-muted">GST @ {pricing.gstRate}%:</span>
                                    <span className="text-muted">
                                        ₹{(pricing.cgstAmount + pricing.sgstAmount).toFixed(2)}
                                    </span>
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="fw-bold fs-5">Total:</span>
                                    <span className="fw-bold text-primary fs-3">₹{totalAmount.toFixed(2)}</span>
                                </div>

                                {paymentMethod !== 'razorpay' && creditBalance > 0 && (
                                    <div className="mt-3 p-3 bg-success bg-opacity-10 rounded-4">
                                        <div className="d-flex justify-content-between mb-1">
                                            <span className="text-success">Credit Applied:</span>
                                            <span className="text-success fw-bold">
                                                - ₹{paymentMethod === 'credit_full' ? totalAmount.toFixed(2) : creditBalance.toFixed(2)}
                                            </span>
                                        </div>
                                        {paymentMethod === 'credit_mixed' && creditBalance < totalAmount && (
                                            <div className="d-flex justify-content-between">
                                                <span className="text-primary">Razorpay Payment:</span>
                                                <span className="text-primary fw-bold">
                                                    ₹{(totalAmount - creditBalance).toFixed(2)}
                                                </span>
                                            </div>
                                        )}
                                        {paymentMethod === 'credit_full' && creditBalance >= totalAmount && (
                                            <div className="d-flex justify-content-between">
                                                <span className="text-success">Fully Paid by Credit</span>
                                                <span className="text-success fw-bold">✅</span>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {enableAutoPay && canEnableAutoPay() && (
                                    <div className="mt-3 p-3 bg-success bg-opacity-10 rounded-4">
                                        <div className="d-flex align-items-center gap-2 text-success">
                                            <FaSyncAlt />
                                            <small className="fw-bold">
                                                AutoPay: ₹{totalAmount.toFixed(2)} every {selectedPeriod?.period || 'cycle'}
                                            </small>
                                        </div>
                                    </div>
                                )}

                                <div className="mt-3 p-3 bg-success bg-opacity-10 rounded-4">
                                    <div className="d-flex align-items-center gap-2 text-success">
                                        <FaShieldAlt />
                                        <small className="fw-bold">Secure Payment • 7-Day Money-Back Guarantee</small>
                                    </div>
                                    {formData.is_gst_registered && formData.gst_tax_id && (
                                        <div className="d-flex align-items-center gap-2 text-success mt-2">
                                            <FaIdCard />
                                            <small className="fw-bold">
                                                GST Invoice will be provided with GSTIN: {formData.gst_tax_id}
                                            </small>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-3">
                                    <div className="d-flex align-items-center gap-2 text-muted small">
                                        <FaCalendar />
                                        <span>Delivery: Instant Setup</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;