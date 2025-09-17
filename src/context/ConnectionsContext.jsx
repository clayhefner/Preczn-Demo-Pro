import React, { createContext, useContext, useState } from "react";

const ConnectionsContext = createContext();

export const useConnections = () => {
  const context = useContext(ConnectionsContext);
  if (!context) {
    throw new Error("useConnections must be used within a ConnectionsProvider");
  }
  return context;
};

const mockKeys = {
  Stripe: "sk_test_stripe123",
  Payrix: "pk_test_payrix456",
};

// Sample merchant data
const getSampleMerchants = () => {
  const currentDate = new Date().toISOString();
  return [
    {
      id: "acct_1A2B3C4D5E6F",
      name: "TechFlow Solutions",
      email: "billing@techflow.com",
      status: "Active",
      type: "SMB",
      revenue: "$280K",
      source: "Stripe",
      stripeCreatedDate: "2022-08-15T10:30:00Z",
      importedDate: currentDate,
      stripeAccountId: "acct_1A2B3C4D5E6F",
      businessType: "technology",
      country: "US",
      joinDate: "2022-08-15",
    },
    {
      id: "acct_2B3C4D5E6F7G",
      name: "Urban Coffee Roasters",
      email: "contact@urbancoffee.com",
      status: "Active",
      type: "Small Business",
      revenue: "$120K",
      source: "Stripe",
      stripeCreatedDate: "2023-01-22T14:15:30Z",
      importedDate: currentDate,
      stripeAccountId: "acct_2B3C4D5E6F7G",
      businessType: "food_and_beverage",
      country: "US",
      joinDate: "2023-01-22",
    },
    {
      id: "acct_3C4D5E6F7G8H",
      name: "CloudSync Enterprise",
      email: "admin@cloudsync.io",
      status: "Active",
      type: "Enterprise",
      revenue: "$2.1M",
      source: "Stripe",
      stripeCreatedDate: "2021-11-08T09:45:22Z",
      importedDate: currentDate,
      stripeAccountId: "acct_3C4D5E6F7G8H",
      businessType: "saas",
      country: "US",
      joinDate: "2021-11-08",
    },
    {
      id: "acct_4D5E6F7G8H9I",
      name: "Artisan Jewelry Co",
      email: "orders@artisanjewelry.com",
      status: "Active",
      type: "Small Business",
      revenue: "$180K",
      source: "Stripe",
      stripeCreatedDate: "2023-03-14T16:20:15Z",
      importedDate: currentDate,
      stripeAccountId: "acct_4D5E6F7G8H9I",
      businessType: "retail",
      country: "US",
      joinDate: "2023-03-14",
    },
    {
      id: "acct_5E6F7G8H9I0J",
      name: "Global Logistics Hub",
      email: "billing@globallogistics.com",
      status: "Active",
      type: "Enterprise",
      revenue: "$5.7M",
      source: "Stripe",
      stripeCreatedDate: "2020-07-23T11:30:45Z",
      importedDate: currentDate,
      stripeAccountId: "acct_5E6F7G8H9I0J",
      businessType: "logistics",
      country: "US",
      joinDate: "2020-07-23",
    },
    {
      id: "acct_6F7G8H9I0J1K",
      name: "EcoFriendly Products",
      email: "support@ecofriendly.com",
      status: "Pending",
      type: "SMB",
      revenue: "$95K",
      source: "Stripe",
      stripeCreatedDate: "2024-01-10T13:25:30Z",
      importedDate: currentDate,
      stripeAccountId: "acct_6F7G8H9I0J1K",
      businessType: "environmental",
      country: "US",
      joinDate: "2024-01-10",
    },
    {
      id: "acct_7G8H9I0J1K2L",
      name: "Digital Marketing Pro",
      email: "contact@digitalmarketingpro.com",
      status: "Active",
      type: "SMB",
      revenue: "$340K",
      source: "Stripe",
      stripeCreatedDate: "2022-12-05T08:15:18Z",
      importedDate: currentDate,
      stripeAccountId: "acct_7G8H9I0J1K2L",
      businessType: "marketing",
      country: "US",
      joinDate: "2022-12-05",
    },
    {
      id: "acct_8H9I0J1K2L3M",
      name: "FitLife Wellness Center",
      email: "membership@fitlifewellness.com",
      status: "Active",
      type: "Small Business",
      revenue: "$210K",
      source: "Stripe",
      stripeCreatedDate: "2023-06-18T14:40:25Z",
      importedDate: currentDate,
      stripeAccountId: "acct_8H9I0J1K2L3M",
      businessType: "health_and_fitness",
      country: "US",
      joinDate: "2023-06-18",
    },
  ];
};

// Sample transaction data
const getSampleTransactions = () => {
  const currentDate = new Date().toISOString();
  return [
    {
      id: "pi_1A2B3C4D5E6F7G8H",
      merchant: "TechFlow Solutions",
      merchantId: "acct_1A2B3C4D5E6F",
      amount: "$2,450.00",
      status: "Completed",
      type: "Payment",
      method: "Credit Card",
      source: "Stripe",
      stripeCreatedDate: "2024-08-20T09:15:30Z",
      importedDate: currentDate,
      fee: "$71.05",
      currency: "USD",
      paymentIntentId: "pi_1A2B3C4D5E6F7G8H",
      description: "Software license renewal",
      date: "2024-08-20",
    },
    {
      id: "pi_2B3C4D5E6F7G8H9I",
      merchant: "Urban Coffee Roasters",
      merchantId: "acct_2B3C4D5E6F7G",
      amount: "$89.99",
      status: "Completed",
      type: "Payment",
      method: "Debit Card",
      source: "Stripe",
      stripeCreatedDate: "2024-08-28T14:22:15Z",
      importedDate: currentDate,
      fee: "$2.87",
      currency: "USD",
      paymentIntentId: "pi_2B3C4D5E6F7G8H9I",
      description: "Coffee subscription",
      date: "2024-08-28",
    },
    {
      id: "pi_3C4D5E6F7G8H9I0J",
      merchant: "CloudSync Enterprise",
      merchantId: "acct_3C4D5E6F7G8H",
      amount: "$15,750.00",
      status: "Completed",
      type: "Payment",
      method: "ACH",
      source: "Stripe",
      stripeCreatedDate: "2024-08-25T11:08:42Z",
      importedDate: currentDate,
      fee: "$236.25",
      currency: "USD",
      paymentIntentId: "pi_3C4D5E6F7G8H9I0J",
      description: "Enterprise cloud services",
      date: "2024-08-25",
    },
    {
      id: "pi_5E6F7G8H9I0J1K2L",
      merchant: "Global Logistics Hub",
      merchantId: "acct_5E6F7G8H9I0J",
      amount: "$8,920.00",
      status: "Completed",
      type: "Payment",
      method: "Wire Transfer",
      source: "Stripe",
      stripeCreatedDate: "2024-08-29T08:30:20Z",
      importedDate: currentDate,
      fee: "$178.40",
      currency: "USD",
      paymentIntentId: "pi_5E6F7G8H9I0J1K2L",
      description: "International shipping services",
      date: "2024-08-29",
    },
    {
      id: "pi_6F7G8H9I0J1K2L3M",
      merchant: "EcoFriendly Products",
      merchantId: "acct_6F7G8H9I0J1K",
      amount: "$156.75",
      status: "Completed",
      type: "Payment",
      method: "Credit Card",
      source: "Stripe",
      stripeCreatedDate: "2024-08-27T13:20:55Z",
      importedDate: currentDate,
      fee: "$4.85",
      currency: "USD",
      paymentIntentId: "pi_6F7G8H9I0J1K2L3M",
      description: "Sustainable packaging supplies",
      date: "2024-08-27",
    },
    {
      id: "pi_7G8H9I0J1K2L3M4N",
      merchant: "Digital Marketing Pro",
      merchantId: "acct_7G8H9I0J1K2L",
      amount: "$1,200.00",
      status: "Completed",
      type: "Payment",
      method: "Credit Card",
      source: "Stripe",
      stripeCreatedDate: "2024-08-28T10:15:35Z",
      importedDate: currentDate,
      fee: "$34.80",
      currency: "USD",
      paymentIntentId: "pi_7G8H9I0J1K2L3M4N",
      description: "Marketing campaign setup",
      date: "2024-08-28",
    },
    {
      id: "pi_8H9I0J1K2L3M4N5O",
      merchant: "FitLife Wellness Center",
      merchantId: "acct_8H9I0J1K2L3M",
      amount: "$450.00",
      status: "Completed",
      type: "Payment",
      method: "Credit Card",
      source: "Stripe",
      stripeCreatedDate: "2024-08-24T17:42:18Z",
      importedDate: currentDate,
      fee: "$13.35",
      currency: "USD",
      paymentIntentId: "pi_8H9I0J1K2L3M4N5O",
      description: "Personal training package",
      date: "2024-08-24",
    },
    {
      id: "pi_9I0J1K2L3M4N5O6P",
      merchant: "TechFlow Solutions",
      merchantId: "acct_1A2B3C4D5E6F",
      amount: "$3,800.00",
      status: "Completed",
      type: "Payment",
      method: "ACH",
      source: "Stripe",
      stripeCreatedDate: "2024-08-23T12:18:25Z",
      importedDate: currentDate,
      fee: "$57.00",
      currency: "USD",
      paymentIntentId: "pi_9I0J1K2L3M4N5O6P",
      description: "Consulting services",
      date: "2024-08-23",
    },
    {
      id: "pi_0J1K2L3M4N5O6P7Q",
      merchant: "Urban Coffee Roasters",
      merchantId: "acct_2B3C4D5E6F7G",
      amount: "$245.50",
      status: "Completed",
      type: "Payment",
      method: "Debit Card",
      source: "Stripe",
      stripeCreatedDate: "2024-08-22T08:55:40Z",
      importedDate: currentDate,
      fee: "$7.37",
      currency: "USD",
      paymentIntentId: "pi_0J1K2L3M4N5O6P7Q",
      description: "Bulk coffee order",
      date: "2024-08-22",
    },
    {
      id: "pi_1K2L3M4N5O6P7Q8R",
      merchant: "CloudSync Enterprise",
      merchantId: "acct_3C4D5E6F7G8H",
      amount: "$22,100.00",
      status: "Completed",
      type: "Payment",
      method: "Wire Transfer",
      source: "Stripe",
      stripeCreatedDate: "2024-08-21T15:30:12Z",
      importedDate: currentDate,
      fee: "$442.00",
      currency: "USD",
      paymentIntentId: "pi_1K2L3M4N5O6P7Q8R",
      description: "Annual enterprise contract",
      date: "2024-08-21",
    },
    {
      id: "pi_2L3M4N5O6P7Q8R9S",
      merchant: "EcoFriendly Products",
      merchantId: "acct_6F7G8H9I0J1K",
      amount: "$78.25",
      status: "Completed",
      type: "Payment",
      method: "Credit Card",
      source: "Stripe",
      stripeCreatedDate: "2024-08-29T11:25:30Z",
      importedDate: currentDate,
      fee: "$2.57",
      currency: "USD",
      paymentIntentId: "pi_2L3M4N5O6P7Q8R9S",
      description: "Eco-friendly cleaning supplies",
      date: "2024-08-29",
    },
  ];
};

export const ConnectionsProvider = ({ children }) => {
  const [apiKeys, setApiKeys] = useState({
    Stripe: "",
    Payrix: "",
    Stax: "",
    Rainforest: "",
  });

  // State for imported merchants with sessionStorage persistence and sample data
  const [importedMerchants, setImportedMerchants] = useState(() => {
    const saved = sessionStorage.getItem("importedMerchants");
    if (saved) {
      return JSON.parse(saved);
    } else {
      // Initialize with sample data and save to sessionStorage
      const sampleMerchants = getSampleMerchants();
      sessionStorage.setItem(
        "importedMerchants",
        JSON.stringify(sampleMerchants)
      );
      return sampleMerchants;
    }
  });

  // State for imported transactions with sessionStorage persistence and sample data
  const [importedTransactions, setImportedTransactions] = useState(() => {
    const saved = sessionStorage.getItem("importedTransactions");
    if (saved) {
      return JSON.parse(saved);
    } else {
      // Initialize with sample data and save to sessionStorage
      const sampleTransactions = getSampleTransactions();
      sessionStorage.setItem(
        "importedTransactions",
        JSON.stringify(sampleTransactions)
      );
      return sampleTransactions;
    }
  });

  const updateApiKey = (provider, value) => {
    setApiKeys((prev) => ({ ...prev, [provider]: value }));
  };

  const setupMockConnections = () => {
    setApiKeys((prev) => ({
      ...prev,
      Stripe: mockKeys.Stripe,
      Payrix: mockKeys.Payrix,
    }));
  };

  const getConnectedServices = () => {
    return Object.entries(apiKeys)
      .filter(([_, key]) => key && key.trim() !== "")
      .map(([name, key]) => ({ name, key }));
  };

  const clearImportedData = () => {
    const sampleMerchants = getSampleMerchants();
    const sampleTransactions = getSampleTransactions();

    setImportedMerchants(sampleMerchants);
    setImportedTransactions(sampleTransactions);
    sessionStorage.setItem(
      "importedMerchants",
      JSON.stringify(sampleMerchants)
    );
    sessionStorage.setItem(
      "importedTransactions",
      JSON.stringify(sampleTransactions)
    );
  };

  const importMerchantsFromStripe = () => {
    // Generate dummy Stripe merchant data only when importing
    const stripeMerchantData = [
      {
        id: "acct_1A2B3C4D5E6F",
        name: "TechFlow Solutions",
        email: "billing@techflow.com",
        status: "Active",
        type: "SMB",
        revenue: "$280K",
        source: "Stripe",
        stripeCreatedDate: "2022-08-15T10:30:00Z", // When created in Stripe
        importedDate: null, // When imported to our system
        stripeAccountId: "acct_1A2B3C4D5E6F",
        businessType: "technology",
        country: "US",
      },
      {
        id: "acct_2B3C4D5E6F7G",
        name: "Urban Coffee Roasters",
        email: "contact@urbancoffee.com",
        status: "Active",
        type: "Small Business",
        revenue: "$120K",
        source: "Stripe",
        stripeCreatedDate: "2023-01-22T14:15:30Z",
        importedDate: null,
        stripeAccountId: "acct_2B3C4D5E6F7G",
        businessType: "food_and_beverage",
        country: "US",
      },
      {
        id: "acct_3C4D5E6F7G8H",
        name: "CloudSync Enterprise",
        email: "admin@cloudsync.io",
        status: "Active",
        type: "Enterprise",
        revenue: "$2.1M",
        source: "Stripe",
        stripeCreatedDate: "2021-11-08T09:45:22Z",
        importedDate: null,
        stripeAccountId: "acct_3C4D5E6F7G8H",
        businessType: "saas",
        country: "US",
      },
      {
        id: "acct_4D5E6F7G8H9I",
        name: "Artisan Jewelry Co",
        email: "orders@artisanjewelry.com",
        status: "Active",
        type: "Small Business",
        revenue: "$180K",
        source: "Stripe",
        stripeCreatedDate: "2023-03-14T16:20:15Z",
        importedDate: null,
        stripeAccountId: "acct_4D5E6F7G8H9I",
        businessType: "retail",
        country: "US",
      },
      {
        id: "acct_5E6F7G8H9I0J",
        name: "Global Logistics Hub",
        email: "billing@globallogistics.com",
        status: "Active",
        type: "Enterprise",
        revenue: "$5.7M",
        source: "Stripe",
        stripeCreatedDate: "2020-07-23T11:30:45Z",
        importedDate: null,
        stripeAccountId: "acct_5E6F7G8H9I0J",
        businessType: "logistics",
        country: "US",
      },
      {
        id: "acct_6F7G8H9I0J1K",
        name: "EcoFriendly Products",
        email: "support@ecofriendly.com",
        status: "Pending",
        type: "SMB",
        revenue: "$95K",
        source: "Stripe",
        stripeCreatedDate: "2024-01-10T13:25:30Z",
        importedDate: null,
        stripeAccountId: "acct_6F7G8H9I0J1K",
        businessType: "environmental",
        country: "US",
      },
      {
        id: "acct_7G8H9I0J1K2L",
        name: "Digital Marketing Pro",
        email: "contact@digitalmarketingpro.com",
        status: "Active",
        type: "SMB",
        revenue: "$340K",
        source: "Stripe",
        stripeCreatedDate: "2022-12-05T08:15:18Z",
        importedDate: null,
        stripeAccountId: "acct_7G8H9I0J1K2L",
        businessType: "marketing",
        country: "US",
      },
      {
        id: "acct_8H9I0J1K2L3M",
        name: "FitLife Wellness Center",
        email: "membership@fitlifewellness.com",
        status: "Active",
        type: "Small Business",
        revenue: "$210K",
        source: "Stripe",
        stripeCreatedDate: "2023-06-18T14:40:25Z",
        importedDate: null,
        stripeAccountId: "acct_8H9I0J1K2L3M",
        businessType: "health_and_fitness",
        country: "US",
      },
    ];

    const currentDate = new Date().toISOString();
    const merchantsToImport = stripeMerchantData.map((merchant) => ({
      ...merchant,
      importedDate: currentDate,
      joinDate: merchant.stripeCreatedDate.split("T")[0], // Use Stripe creation date as join date
    }));

    setImportedMerchants(merchantsToImport);
    sessionStorage.setItem(
      "importedMerchants",
      JSON.stringify(merchantsToImport)
    );
    return {
      success: true,
      count: merchantsToImport.length,
      merchants: merchantsToImport,
    };
  };

  const importTransactionsFromStripe = () => {
    // Generate dummy Stripe transaction data only when importing
    // All transactions are completed payments only
    const stripeTransactionData = [
      {
        id: "pi_1A2B3C4D5E6F7G8H",
        merchant: "TechFlow Solutions",
        merchantId: "acct_1A2B3C4D5E6F",
        amount: "$2,450.00",
        status: "Completed",
        type: "Payment",
        method: "Credit Card",
        source: "Stripe",
        stripeCreatedDate: "2024-08-20T09:15:30Z",
        importedDate: null,
        fee: "$71.05",
        currency: "USD",
        paymentIntentId: "pi_1A2B3C4D5E6F7G8H",
        description: "Software license renewal",
      },
      {
        id: "pi_2B3C4D5E6F7G8H9I",
        merchant: "Urban Coffee Roasters",
        merchantId: "acct_2B3C4D5E6F7G",
        amount: "$89.99",
        status: "Completed",
        type: "Payment",
        method: "Debit Card",
        source: "Stripe",
        stripeCreatedDate: "2024-08-28T14:22:15Z",
        importedDate: null,
        fee: "$2.87",
        currency: "USD",
        paymentIntentId: "pi_2B3C4D5E6F7G8H9I",
        description: "Coffee subscription",
      },
      {
        id: "pi_3C4D5E6F7G8H9I0J",
        merchant: "CloudSync Enterprise",
        merchantId: "acct_3C4D5E6F7G8H",
        amount: "$15,750.00",
        status: "Completed",
        type: "Payment",
        method: "ACH",
        source: "Stripe",
        stripeCreatedDate: "2024-08-25T11:08:42Z",
        importedDate: null,
        fee: "$236.25",
        currency: "USD",
        paymentIntentId: "pi_3C4D5E6F7G8H9I0J",
        description: "Enterprise cloud services",
      },
      {
        id: "pi_5E6F7G8H9I0J1K2L",
        merchant: "Global Logistics Hub",
        merchantId: "acct_5E6F7G8H9I0J",
        amount: "$8,920.00",
        status: "Completed",
        type: "Payment",
        method: "Wire Transfer",
        source: "Stripe",
        stripeCreatedDate: "2024-08-29T08:30:20Z",
        importedDate: null,
        fee: "$178.40",
        currency: "USD",
        paymentIntentId: "pi_5E6F7G8H9I0J1K2L",
        description: "International shipping services",
      },
      {
        id: "pi_6F7G8H9I0J1K2L3M",
        merchant: "EcoFriendly Products",
        merchantId: "acct_6F7G8H9I0J1K",
        amount: "$156.75",
        status: "Completed",
        type: "Payment",
        method: "Credit Card",
        source: "Stripe",
        stripeCreatedDate: "2024-08-27T13:20:55Z",
        importedDate: null,
        fee: "$4.85",
        currency: "USD",
        paymentIntentId: "pi_6F7G8H9I0J1K2L3M",
        description: "Sustainable packaging supplies",
      },
      {
        id: "pi_7G8H9I0J1K2L3M4N",
        merchant: "Digital Marketing Pro",
        merchantId: "acct_7G8H9I0J1K2L",
        amount: "$1,200.00",
        status: "Completed",
        type: "Payment",
        method: "Credit Card",
        source: "Stripe",
        stripeCreatedDate: "2024-08-28T10:15:35Z",
        importedDate: null,
        fee: "$34.80",
        currency: "USD",
        paymentIntentId: "pi_7G8H9I0J1K2L3M4N",
        description: "Marketing campaign setup",
      },
      {
        id: "pi_8H9I0J1K2L3M4N5O",
        merchant: "FitLife Wellness Center",
        merchantId: "acct_8H9I0J1K2L3M",
        amount: "$450.00",
        status: "Completed",
        type: "Payment",
        method: "Credit Card",
        source: "Stripe",
        stripeCreatedDate: "2024-08-24T17:42:18Z",
        importedDate: null,
        fee: "$13.35",
        currency: "USD",
        paymentIntentId: "pi_8H9I0J1K2L3M4N5O",
        description: "Personal training package",
      },
      {
        id: "pi_9I0J1K2L3M4N5O6P",
        merchant: "TechFlow Solutions",
        merchantId: "acct_1A2B3C4D5E6F",
        amount: "$3,800.00",
        status: "Completed",
        type: "Payment",
        method: "ACH",
        source: "Stripe",
        stripeCreatedDate: "2024-08-23T12:18:25Z",
        importedDate: null,
        fee: "$57.00",
        currency: "USD",
        paymentIntentId: "pi_9I0J1K2L3M4N5O6P",
        description: "Consulting services",
      },
      {
        id: "pi_0J1K2L3M4N5O6P7Q",
        merchant: "Urban Coffee Roasters",
        merchantId: "acct_2B3C4D5E6F7G",
        amount: "$245.50",
        status: "Completed",
        type: "Payment",
        method: "Debit Card",
        source: "Stripe",
        stripeCreatedDate: "2024-08-22T08:55:40Z",
        importedDate: null,
        fee: "$7.37",
        currency: "USD",
        paymentIntentId: "pi_0J1K2L3M4N5O6P7Q",
        description: "Bulk coffee order",
      },
      {
        id: "pi_1K2L3M4N5O6P7Q8R",
        merchant: "CloudSync Enterprise",
        merchantId: "acct_3C4D5E6F7G8H",
        amount: "$22,100.00",
        status: "Completed",
        type: "Payment",
        method: "Wire Transfer",
        source: "Stripe",
        stripeCreatedDate: "2024-08-21T15:30:12Z",
        importedDate: null,
        fee: "$442.00",
        currency: "USD",
        paymentIntentId: "pi_1K2L3M4N5O6P7Q8R",
        description: "Annual enterprise contract",
      },
      {
        id: "pi_2L3M4N5O6P7Q8R9S",
        merchant: "EcoFriendly Products",
        merchantId: "acct_6F7G8H9I0J1K",
        amount: "$78.25",
        status: "Completed",
        type: "Payment",
        method: "Credit Card",
        source: "Stripe",
        stripeCreatedDate: "2024-08-29T11:25:30Z",
        importedDate: null,
        fee: "$2.57",
        currency: "USD",
        paymentIntentId: "pi_2L3M4N5O6P7Q8R9S",
        description: "Eco-friendly cleaning supplies",
      },
    ];

    const currentDate = new Date().toISOString();
    const transactionsToImport = stripeTransactionData.map((transaction) => ({
      ...transaction,
      importedDate: currentDate,
      date: transaction.stripeCreatedDate.split("T")[0], // Use Stripe creation date as transaction date
    }));

    setImportedTransactions(transactionsToImport);
    sessionStorage.setItem(
      "importedTransactions",
      JSON.stringify(transactionsToImport)
    );
    return {
      success: true,
      count: transactionsToImport.length,
      transactions: transactionsToImport,
    };
  };

  const value = {
    apiKeys,
    updateApiKey,
    setupMockConnections,
    getConnectedServices,
    clearImportedData,
    importedMerchants,
    importMerchantsFromStripe,
    importedTransactions,
    importTransactionsFromStripe,
  };

  return (
    <ConnectionsContext.Provider value={value}>
      {children}
    </ConnectionsContext.Provider>
  );
};

export const useConnectionsHook = () => useConnections();
