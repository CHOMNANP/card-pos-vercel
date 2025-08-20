<template>
  <div class="min-h-screen bg-slate-50 text-slate-800">
    <!-- Top bar -->
    <header
      class="sticky top-0 z-30 flex items-center gap-3 bg-indigo-700 text-white px-4 py-3 shadow"
    >
      <NuxtLink
        to="/"
        class="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20"
      >
        <span class="i-lucide-arrow-left" aria-hidden="true" />
        <span class="sr-only">Back to POS</span>
      </NuxtLink>
      <h1 class="text-xl font-semibold tracking-wide">Manage Providers</h1>
    </header>

    <div class="p-4 md:p-6 max-w-6xl mx-auto">
      <!-- Add New Provider Section -->
      <section
        class="mb-8 rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden"
      >
        <header class="bg-slate-100 px-4 py-3 border-b border-slate-200">
          <h2 class="font-semibold">
            {{ editingProvider ? "Edit Provider" : "Add New Provider" }}
          </h2>
        </header>

        <div class="p-4">
          <form class="space-y-4" @submit.prevent="saveProvider">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-sm font-medium text-slate-600"
                  >Provider Name</label
                >
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="e.g., Smart, Cellcard"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div class="space-y-2">
                <label class="text-sm font-medium text-slate-600"
                  >Color Theme</label
                >
                <select
                  v-model="form.color"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select a color</option>
                  <option
                    v-for="(color, index) in colorOptions"
                    :key="color"
                    :value="color"
                  >
                    Color {{ index + 1 }}
                  </option>
                </select>
              </div>
            </div>

            <div class="space-y-4">
              <label class="text-sm font-medium text-slate-600"
                >Denomination Values with Discount Rates</label
              >

              <!-- Existing values -->
              <div class="space-y-3">
                <div
                  v-for="(valueWithRates, index) in form.values"
                  :key="index"
                  class="bg-slate-50 rounded-lg p-3 border border-slate-200"
                >
                  <div
                    class="grid grid-cols-1 md:grid-cols-4 gap-3 items-center"
                  >
                    <!-- Value -->
                    <div class="space-y-1">
                      <label class="text-xs text-slate-500">Value (USD)</label>
                      <div class="flex items-center gap-1">
                        <span>$</span>
                        <input
                          v-model.number="valueWithRates.value"
                          type="number"
                          step="0.1"
                          min="0.1"
                          class="w-20 bg-white border border-slate-300 rounded px-2 py-1 text-sm"
                          @blur="sortValues"
                        />
                      </div>
                    </div>

                    <!-- Low Rate -->
                    <div class="space-y-1">
                      <label class="text-xs text-slate-500">Low Rate (%)</label>
                      <input
                        v-model.number="valueWithRates.discountRates.low"
                        type="number"
                        step="0.1"
                        min="0"
                        max="100"
                        class="w-full bg-white border border-slate-300 rounded px-2 py-1 text-sm"
                      />
                    </div>

                    <!-- Medium Rate -->
                    <div class="space-y-1">
                      <label class="text-xs text-slate-500"
                        >Medium Rate (%)</label
                      >
                      <input
                        v-model.number="valueWithRates.discountRates.medium"
                        type="number"
                        step="0.1"
                        min="0"
                        max="100"
                        class="w-full bg-white border border-slate-300 rounded px-2 py-1 text-sm"
                      />
                    </div>

                    <!-- High Rate -->
                    <div class="space-y-1">
                      <label class="text-xs text-slate-500"
                        >High Rate (%)</label
                      >
                      <div class="flex items-center gap-2">
                        <input
                          v-model.number="valueWithRates.discountRates.high"
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          class="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-sm"
                        />
                        <button
                          type="button"
                          class="text-red-500 hover:text-red-700 p-1"
                          title="Remove value"
                          @click="removeValue(index)"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Preview calculated prices -->
                  <div class="mt-2 flex gap-2 text-xs">
                    <span class="text-slate-500">Preview:</span>
                    <span class="text-green-600"
                      >Low: ${{
                        (
                          valueWithRates.value *
                          (1 - valueWithRates.discountRates.low / 100)
                        ).toFixed(2)
                      }}</span
                    >
                    <span class="text-yellow-600"
                      >Med: ${{
                        (
                          valueWithRates.value *
                          (1 - valueWithRates.discountRates.medium / 100)
                        ).toFixed(2)
                      }}</span
                    >
                    <span class="text-red-600"
                      >High: ${{
                        (
                          valueWithRates.value *
                          (1 - valueWithRates.discountRates.high / 100)
                        ).toFixed(2)
                      }}</span
                    >
                  </div>
                </div>
              </div>

              <!-- Add new value form -->
              <div
                class="bg-white border-2 border-dashed border-slate-300 rounded-lg p-3"
              >
                <div class="text-sm font-medium text-slate-600 mb-2">
                  Add New Value
                </div>
                <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div class="space-y-1">
                    <label class="text-xs text-slate-500">Value (USD)</label>
                    <div class="flex items-center gap-1">
                      <span>$</span>
                      <input
                        v-model.number="newValueForm.value"
                        type="number"
                        step="0.1"
                        min="0.1"
                        placeholder="0.00"
                        class="w-20 border border-slate-300 rounded px-2 py-1 text-sm"
                      />
                    </div>
                  </div>

                  <div class="space-y-1">
                    <label class="text-xs text-slate-500">Low Rate (%)</label>
                    <input
                      v-model.number="newValueForm.discountRates.low"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      placeholder="0.0"
                      class="w-full border border-slate-300 rounded px-2 py-1 text-sm"
                    />
                  </div>

                  <div class="space-y-1">
                    <label class="text-xs text-slate-500"
                      >Medium Rate (%)</label
                    >
                    <input
                      v-model.number="newValueForm.discountRates.medium"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      placeholder="0.0"
                      class="w-full border border-slate-300 rounded px-2 py-1 text-sm"
                    />
                  </div>

                  <div class="space-y-1">
                    <label class="text-xs text-slate-500">High Rate (%)</label>
                    <div class="flex items-center gap-2">
                      <input
                        v-model.number="newValueForm.discountRates.high"
                        type="number"
                        step="0.1"
                        min="0"
                        max="100"
                        placeholder="0.0"
                        class="flex-1 border border-slate-300 rounded px-2 py-1 text-sm"
                      />
                      <button
                        type="button"
                        class="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700 text-sm"
                        :disabled="
                          !newValueForm.value || newValueForm.value <= 0
                        "
                        @click="addValue"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Color Preview -->
            <div v-if="form.color" class="space-y-2">
              <label class="text-sm font-medium text-slate-600">Preview</label>
              <div class="flex gap-2">
                <button
                  v-for="valueWithRates in form.values.slice(0, 4)"
                  :key="valueWithRates.value"
                  type="button"
                  :class="[
                    'h-12 px-4 rounded-xl font-semibold shadow-sm border text-sm',
                    form.color,
                  ]"
                >
                  ${{ valueWithRates.value }}
                </button>
              </div>
            </div>

            <div class="flex gap-3">
              <button
                type="submit"
                :disabled="
                  !form.name || !form.color || form.values.length === 0
                "
                class="px-6 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                {{ editingProvider ? "Update Provider" : "Add Provider" }}
              </button>

              <button
                v-if="editingProvider"
                type="button"
                class="px-6 py-2 rounded-xl border border-slate-300 hover:bg-slate-50"
                @click="cancelEdit"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </section>

      <!-- Existing Providers -->
      <section
        class="rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden"
      >
        <header
          class="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between"
        >
          <h2 class="font-semibold">Current Providers</h2>
          <button
            class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-sm"
            @click="resetToDefaults"
          >
            Reset to Defaults
          </button>
        </header>

        <div class="divide-y divide-slate-200">
          <div v-for="provider in providers" :key="provider.id" class="p-4">
            <div class="flex items-start justify-between mb-3">
              <h3 class="font-semibold text-lg">{{ provider.name }}</h3>
              <div class="flex gap-2">
                <button
                  class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-sm"
                  @click="editProvider(provider)"
                >
                  Edit
                </button>
                <button
                  class="px-3 py-1.5 rounded-lg border border-red-300 hover:bg-red-50 text-red-600 text-sm"
                  @click="deleteProviderWithConfirm(provider.id)"
                >
                  Delete
                </button>
              </div>
            </div>

            <div
              class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
            >
              <div
                v-for="valueWithRates in provider.values"
                :key="valueWithRates.value"
                class="bg-slate-50 rounded-lg p-3 border border-slate-200"
              >
                <div class="flex items-center justify-between mb-2">
                  <span
                    :class="[
                      'inline-flex items-center justify-center h-8 px-3 rounded-lg font-semibold text-sm',
                      provider.color,
                    ]"
                  >
                    ${{ valueWithRates.value }}
                  </span>
                </div>
                <div class="space-y-1 text-xs">
                  <div class="flex justify-between">
                    <span class="text-slate-500">Low:</span>
                    <span class="text-green-600 font-medium">
                      {{ valueWithRates.discountRates.low }}% (${{
                        (
                          valueWithRates.value *
                          (1 - valueWithRates.discountRates.low / 100)
                        ).toFixed(2)
                      }})
                    </span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-500">Medium:</span>
                    <span class="text-yellow-600 font-medium">
                      {{ valueWithRates.discountRates.medium }}% (${{
                        (
                          valueWithRates.value *
                          (1 - valueWithRates.discountRates.medium / 100)
                        ).toFixed(2)
                      }})
                    </span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-500">High:</span>
                    <span class="text-red-600 font-medium">
                      {{ valueWithRates.discountRates.high }}% (${{
                        (
                          valueWithRates.value *
                          (1 - valueWithRates.discountRates.high / 100)
                        ).toFixed(2)
                      }})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="providers.length === 0"
            class="p-8 text-center text-slate-400"
          >
            No providers configured. Add your first provider above.
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import type { Provider, ValueWithRates } from "~/composables/useProviders";

const {
  providers,
  colorOptions,
  addProvider,
  updateProvider,
  deleteProvider,
  resetProviders,
} = useProviders();

// Form state
const form = reactive({
  name: "",
  color: "",
  values: [] as ValueWithRates[],
});

const newValueForm = reactive({
  value: null as number | null,
  discountRates: {
    low: 0,
    medium: 0,
    high: 0,
  },
});

const editingProvider = ref<Provider | null>(null);

// Sort values after editing
const sortValues = () => {
  form.values.sort((a, b) => a.value - b.value);
};

// Add value to the form
const addValue = () => {
  if (
    newValueForm.value &&
    newValueForm.value > 0 &&
    !form.values.some((v) => v.value === newValueForm.value)
  ) {
    form.values.push({
      value: newValueForm.value,
      discountRates: {
        low: newValueForm.discountRates.low || 0,
        medium: newValueForm.discountRates.medium || 0,
        high: newValueForm.discountRates.high || 0,
      },
    });
    form.values.sort((a, b) => a.value - b.value);

    // Reset form
    newValueForm.value = null;
    newValueForm.discountRates.low = 0;
    newValueForm.discountRates.medium = 0;
    newValueForm.discountRates.high = 0;
  }
};

// Remove value from the form
const removeValue = (index: number) => {
  form.values.splice(index, 1);
};

// Save provider (add new or update existing)
const saveProvider = () => {
  if (!form.name || !form.color || form.values.length === 0) return;

  if (editingProvider.value) {
    updateProvider(editingProvider.value.id, {
      name: form.name,
      color: form.color,
      values: form.values,
    });
    editingProvider.value = null;
  } else {
    addProvider(form.name, form.color, form.values);
  }

  // Reset form
  form.name = "";
  form.color = "";
  form.values = [];
};

// Edit existing provider
const editProvider = (provider: Provider) => {
  editingProvider.value = provider;
  form.name = provider.name;
  form.color = provider.color;
  form.values = [...provider.values];
};

// Cancel editing
const cancelEdit = () => {
  editingProvider.value = null;
  form.name = "";
  form.color = "";
  form.values = [];
};

// Delete provider with confirmation
const deleteProviderWithConfirm = (id: number) => {
  if (confirm("Are you sure you want to delete this provider?")) {
    deleteProvider(id);
  }
};

// Reset to default providers
const resetToDefaults = () => {
  if (
    confirm(
      "Are you sure you want to reset to default providers? This will remove all custom providers."
    )
  ) {
    resetProviders();
  }
};
</script>

<style>
/* Icon placeholders */
.i-lucide-arrow-left::before {
  content: "←";
}
</style>
