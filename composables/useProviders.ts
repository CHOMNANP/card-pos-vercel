import { reactive } from "vue";

export interface ValueWithRates {
  value: number;
  discountRates: {
    low: number; // percentage
    medium: number; // percentage
    high: number; // percentage
  };
}

export interface Provider {
  id: number;
  name: string;
  color: string;
  values: ValueWithRates[];
}

const defaultProviders: Provider[] = [
  {
    id: 1,
    name: "Smart",
    color: "bg-emerald-100 hover:bg-emerald-200 border-emerald-300",
    values: [
      { value: 1, discountRates: { low: 1, medium: 1.5, high: 2 } },
      { value: 1.5, discountRates: { low: 0.8, medium: 1.2, high: 1.8 } },
      { value: 5, discountRates: { low: 0.5, medium: 1, high: 1.5 } },
      { value: 10, discountRates: { low: 0.3, medium: 0.8, high: 1.2 } },
    ],
  },
  {
    id: 2,
    name: "Cellcard",
    color: "bg-orange-100 hover:bg-orange-200 border-orange-300",
    values: [
      { value: 1, discountRates: { low: 1, medium: 1.5, high: 2 } },
      { value: 1.5, discountRates: { low: 0.8, medium: 1.2, high: 1.8 } },
      { value: 5, discountRates: { low: 0.5, medium: 1, high: 1.5 } },
      { value: 10, discountRates: { low: 0.3, medium: 0.8, high: 1.2 } },
    ],
  },
  {
    id: 3,
    name: "Metfone",
    color: "bg-amber-100 hover:bg-amber-200 border-amber-300",
    values: [
      { value: 1, discountRates: { low: 1, medium: 1.5, high: 2 } },
      { value: 1.5, discountRates: { low: 0.8, medium: 1.2, high: 1.8 } },
      { value: 2, discountRates: { low: 0.7, medium: 1.1, high: 1.6 } },
      { value: 5, discountRates: { low: 0.5, medium: 1, high: 1.5 } },
      { value: 10, discountRates: { low: 0.3, medium: 0.8, high: 1.2 } },
    ],
  },
  {
    id: 4,
    name: "Seatel",
    color: "bg-pink-100 hover:bg-pink-200 border-pink-300",
    values: [
      { value: 1, discountRates: { low: 1, medium: 1.5, high: 2 } },
      { value: 5, discountRates: { low: 0.5, medium: 1, high: 1.5 } },
    ],
  },
];

const colorOptions = [
  "bg-emerald-100 hover:bg-emerald-200 border-emerald-300",
  "bg-orange-100 hover:bg-orange-200 border-orange-300",
  "bg-amber-100 hover:bg-amber-200 border-amber-300",
  "bg-pink-100 hover:bg-pink-200 border-pink-300",
  "bg-blue-100 hover:bg-blue-200 border-blue-300",
  "bg-purple-100 hover:bg-purple-200 border-purple-300",
  "bg-red-100 hover:bg-red-200 border-red-300",
  "bg-green-100 hover:bg-green-200 border-green-300",
  "bg-yellow-100 hover:bg-yellow-200 border-yellow-300",
  "bg-indigo-100 hover:bg-indigo-200 border-indigo-300",
];

const STORAGE_KEY = "pos-providers";

let nextId = 5;

// Reactive providers array
const providers = reactive<Provider[]>([]);

export const useProviders = () => {
  // Load providers from localStorage or use defaults
  const loadProviders = () => {
    if (process.client) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsedProviders = JSON.parse(stored);
          providers.splice(0, providers.length, ...parsedProviders);
          nextId =
            Math.max(...parsedProviders.map((p: Provider) => p.id), 0) + 1;
        } else {
          providers.splice(0, providers.length, ...defaultProviders);
          saveProviders();
        }
      } catch (error) {
        console.error("Error loading providers:", error);
        providers.splice(0, providers.length, ...defaultProviders);
      }
    }
  };

  // Save providers to localStorage
  const saveProviders = () => {
    if (process.client) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(providers));
      } catch (error) {
        console.error("Error saving providers:", error);
      }
    }
  };

  // Add a new provider
  const addProvider = (
    name: string,
    color: string,
    values: ValueWithRates[]
  ) => {
    const newProvider: Provider = {
      id: nextId++,
      name,
      color,
      values: [...values].sort((a, b) => a.value - b.value),
    };
    providers.push(newProvider);
    saveProviders();
    return newProvider;
  };

  // Update an existing provider
  const updateProvider = (
    id: number,
    updates: Partial<Omit<Provider, "id">>
  ) => {
    const index = providers.findIndex((p) => p.id === id);
    if (index !== -1) {
      Object.assign(providers[index], updates);
      if (updates.values) {
        providers[index].values = [...updates.values].sort(
          (a, b) => a.value - b.value
        );
      }
      saveProviders();
      return providers[index];
    }
    return null;
  };

  // Delete a provider
  const deleteProvider = (id: number) => {
    const index = providers.findIndex((p) => p.id === id);
    if (index !== -1) {
      providers.splice(index, 1);
      saveProviders();
      return true;
    }
    return false;
  };

  // Reset to default providers
  const resetProviders = () => {
    providers.splice(0, providers.length, ...defaultProviders);
    nextId = 5;
    saveProviders();
  };

  // Calculate discount amount for a specific value and level
  const calculateDiscount = (
    valueWithRates: ValueWithRates,
    level: "none" | "low" | "medium" | "high"
  ) => {
    if (level === "none") return 0;
    const rate = valueWithRates.discountRates[level];
    return valueWithRates.value * (rate / 100);
  };

  // Get filtered providers (for search functionality)
  const getFilteredProviders = (searchQuery: string) => {
    if (!searchQuery.trim()) return providers;

    return providers
      .map((p) => ({
        ...p,
        values: p.values.filter((v) =>
          `${v.value}`.includes(searchQuery.replace("$", ""))
        ),
      }))
      .filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.values.length > 0
      );
  };

  // Initialize providers on first use
  if (providers.length === 0) {
    loadProviders();
  }

  return {
    providers,
    colorOptions,
    addProvider,
    updateProvider,
    deleteProvider,
    resetProviders,
    saveProviders,
    loadProviders,
    getFilteredProviders,
    calculateDiscount,
  };
};
