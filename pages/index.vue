<template>
  <div class="min-h-screen bg-slate-50 text-slate-800">
    <!-- Top bar -->
    <header
      class="sticky top-0 z-30 flex items-center gap-3 bg-indigo-700 text-white px-4 py-3 shadow"
    >
      <button
        class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20"
        @click="sidebarOpen = !sidebarOpen"
      >
        <span class="i-lucide-menu" aria-hidden="true" />
        <span class="sr-only">Toggle menu</span>
      </button>
      <h1 class="text-xl font-semibold tracking-wide">Sov Huyseng — Admin</h1>
      <div class="ml-auto">
        <NuxtLink
          to="/providers"
          class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm"
        >
          <span class="i-lucide-settings" aria-hidden="true" />
          Manage Providers
        </NuxtLink>
      </div>
    </header>

    <div class="flex">
      <!-- Sidebar -->
      <!-- <aside
        :class="[
          'w-64 shrink-0 bg-slate-900 text-slate-100 min-h-[calc(100vh-56px)] md:translate-x-0 transition-transform duration-300 ease-out',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        ]"
      >
        <div class="p-4 text-sm uppercase tracking-wider text-slate-400">
          Administration
        </div>
        <nav class="px-2 pb-6 space-y-1">
          <NuxtLink
            v-for="item in nav"
            :key="item"
            to="#"
            class="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-800"
          >
            <span class="i-lucide-chevron-right text-slate-400" />
            <span>{{ item }}</span>
          </NuxtLink>
        </nav>
        <div class="p-4 text-sm uppercase tracking-wider text-slate-400">
          Cashier
        </div>
        <nav class="px-2 pb-6 space-y-1">
          <NuxtLink
            v-for="item in cashierNav"
            :key="item"
            to="#"
            class="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-800"
          >
            <span class="i-lucide-chevron-right text-slate-400" />
            <span>{{ item }}</span>
          </NuxtLink>
        </nav>
      </aside> -->

      <!-- Main -->
      <main class="flex-1 p-4 md:p-6">
        <!-- <div class="mb-4 md:mb-6">
          <h2 class="text-2xl font-bold">New Sale</h2>
        </div> -->

        <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <!-- Product List -->
          <section
            class="rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden col-span-2"
          >
            <header
              class="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between"
            >
              <h3 class="font-semibold">Card Denominations</h3>
              <div class="flex items-center gap-3">
                <div class="flex items-center gap-2 text-xs text-slate-600">
                  <span>Rate:</span>
                  <input
                    v-model.number="exchangeRate"
                    type="number"
                    step="1"
                    min="1"
                    class="w-20 px-2 py-1 rounded border border-slate-300 text-center text-xs"
                  />
                  <span>KHR</span>
                </div>
                <div class="w-px h-4 bg-slate-300" />
                <label class="text-sm text-slate-600">Discount Level:</label>
                <select
                  v-model="selectedDiscountLevel"
                  class="px-3 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="none">None</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </header>

            <div class="divide-y divide-slate-200">
              <div
                v-for="provider in filteredProviders"
                :key="provider.id"
                class="p-4"
              >
                <h4 class="mb-3 font-semibold">{{ provider.name }}</h4>

                <div class="grid grid-cols-5 gap-2">
                  <button
                    v-for="valueItem in provider.values"
                    :key="valueItem.value"
                    :class="[
                      'h-16 rounded-xl font-semibold shadow-sm border text-sm hover:translate-y-[-1px] active:translate-y-[0px] transition-transform flex flex-col items-center justify-center',
                      provider.color,
                    ]"
                    @click="addItem(provider, valueItem)"
                  >
                    <span class="text-lg">{{
                      formatPrice(valueItem.value)
                    }}</span>
                    <span
                      v-if="selectedDiscountLevel !== 'none'"
                      class="text-xs opacity-75"
                      >-{{
                        valueItem.discountRates[selectedDiscountLevel]
                      }}%</span
                    >
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- Sale Detail -->
          <section
            class="rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden col-span-3"
          >
            <!-- <header class="bg-emerald-50 px-4 py-3 border-b border-slate-200">
              <h3 class="font-semibold">New Sale Detail</h3>
            </header> -->

            <div class="p-4 space-y-4">
              <div class="overflow-auto">
                <table class="min-w-full text-sm">
                  <thead class="text-left text-slate-500">
                    <tr>
                      <th class="py-2 pr-2 w-10">#</th>
                      <th class="py-2 pr-2">Provider</th>
                      <th class="py-2 pr-2 text-right">Original</th>
                      <th class="py-2 pr-2 text-center">Level</th>
                      <th class="py-2 pr-2 text-right" colspan="2">Qty</th>
                      <th class="py-2 pr-2 text-right">Amount</th>
                      <th class="py-2 pr-2 text-right">Discount</th>
                      <th class="py-2 pr-2 text-right" />
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="items.length === 0" class="text-slate-400">
                      <td colspan="9" class="py-6 text-center">
                        No items yet. Click a denomination to add.
                      </td>
                    </tr>
                    <tr
                      v-for="(it, idx) in items"
                      :key="it.uid"
                      class="border-t border-slate-200 text-xl font-bold"
                    >
                      <td class="py-2 pr-2">{{ idx + 1 }}</td>
                      <td class="py-2 pr-2">{{ it.provider }}</td>
                      <td class="py-2 pr-2 text-right">
                        {{ formatPrice(it.originalValue) }}
                      </td>
                      <td class="py-2 pr-2 text-center">
                        <span
                          :class="[
                            'px-2 py-1 rounded text-xs font-semibold',
                            it.discountLevel === 'none'
                              ? 'bg-gray-100 text-gray-600'
                              : it.discountLevel === 'low'
                              ? 'bg-green-100 text-green-800'
                              : it.discountLevel === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800',
                          ]"
                        >
                          {{ it.discountLevel.toUpperCase() }}
                        </span>
                      </td>
                      <td class="py-2 pr-2 text-right" colspan="2">
                        <div class="inline-flex items-center gap-2">
                          <button
                            class="w-7 h-7 rounded-lg border"
                            tabindex="-1"
                            @click="decrement(it)"
                          >
                            −
                          </button>
                          <input
                            v-model.number="it.qty"
                            type="number"
                            min="1"
                            class="w-full text-center rounded-lg border px-2 py-1"
                          />
                          <button
                            class="w-7 h-7 rounded-lg border"
                            tabindex="-1"
                            @click="increment(it)"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td class="py-2 pr-2 text-right">
                        {{ formatPrice(it.originalValue * it.qty) }}
                      </td>
                      <td class="py-2 pr-2 text-right text-green-600">
                        −{{ formatPrice(it.discountAmount * it.qty) }}
                      </td>
                      <td class="py-2 pr-2 text-right">
                        <button
                          class="px-3 py-1.5 rounded-xl border hover:bg-slate-50 text-red-400"
                          tabindex="-1"
                          @click="remove(idx)"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="size-6"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                            />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="border-t border-slate-200 pt-4">
                <dl class="space-y-2 text-sm">
                  <div class="flex justify-between">
                    <dt class="text-slate-500">Original Total</dt>
                    <dd class="font-medium text-right">
                      ${{
                        originalTotal.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })
                      }}
                    </dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-slate-500">Total Discount</dt>
                    <dd class="font-medium text-right text-green-600">
                      −${{
                        totalDiscountAmount.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })
                      }}
                    </dd>
                  </div>
                  <div
                    class="flex justify-between text-lg border-t border-slate-200 pt-2"
                  >
                    <dt class="font-semibold">Final Total (USD)</dt>
                    <dd class="font-bold text-right">
                      ${{
                        subtotal.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })
                      }}
                    </dd>
                  </div>
                  <div class="flex justify-between text-sm">
                    <dt class="text-slate-500">Final Total (KHR)</dt>
                    <dd class="font-medium text-right">
                      ៛{{
                        subtotalKHR.toLocaleString("en-US", {
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 0,
                        })
                      }}
                    </dd>
                  </div>
                  <div class="flex justify-between text-xs text-slate-400">
                    <dt>Exchange Rate</dt>
                    <dd>
                      1 USD = {{ exchangeRate.toLocaleString("en-US") }} KHR
                    </dd>
                  </div>
                </dl>

                <!-- Payment Button -->
                <div class="border-t border-slate-200 pt-4 mt-4">
                  <button
                    v-if="items.length > 0"
                    class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                    @click="showPaymentModal = true"
                  >
                    Collect Payment - {{ formatPrice(subtotal) }}
                  </button>
                  <div v-else class="text-center text-slate-400 py-8">
                    Add items to proceed with payment
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Payment Modal -->
        <div
          v-if="showPaymentModal"
          class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          @click.self="showPaymentModal = false"
        >
          <div
            class="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div
              class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 rounded-t-xl"
            >
              <div class="flex items-center justify-between">
                <h3 class="text-lg font-semibold">Payment Collection</h3>
                <button
                  class="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"
                  @click="showPaymentModal = false"
                >
                  ×
                </button>
              </div>
            </div>

            <div class="px-6 py-4 space-y-4">
              <!-- Order Summary -->
              <div class="bg-slate-50 rounded-lg p-4">
                <h4 class="font-semibold text-sm mb-3">Order Summary</h4>
                <dl class="space-y-2 text-sm">
                  <div class="flex justify-between">
                    <dt class="text-slate-500">Original Total</dt>
                    <dd class="font-medium">
                      {{ formatPrice(originalTotal) }}
                    </dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-slate-500">Total Discount</dt>
                    <dd class="font-medium text-green-600">
                      −{{ formatPrice(totalDiscountAmount) }}
                    </dd>
                  </div>
                  <div
                    class="flex justify-between text-lg border-t border-slate-200 pt-2"
                  >
                    <dt class="font-semibold">Final Total (USD)</dt>
                    <dd class="font-bold">{{ formatPrice(subtotal) }}</dd>
                  </div>
                  <div class="flex justify-between text-sm">
                    <dt class="text-slate-500">Final Total (KHR)</dt>
                    <dd class="font-medium">
                      ៛{{
                        subtotalKHR.toLocaleString("en-US", {
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 0,
                        })
                      }}
                    </dd>
                  </div>
                  <div class="flex justify-between text-xs text-slate-400">
                    <dt>Exchange Rate</dt>
                    <dd>
                      1 USD = {{ exchangeRate.toLocaleString("en-US") }} KHR
                    </dd>
                  </div>
                </dl>
              </div>

              <!-- Payment Form -->
              <div class="space-y-4">
                <h4 class="font-semibold text-sm">Payment Received</h4>

                <div class="space-y-3">
                  <div class="space-y-2">
                    <label class="text-sm text-slate-600">USD Amount</label>
                    <input
                      v-model.number="receivedAmountUSD"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div class="space-y-2">
                    <label class="text-sm text-slate-600">KHR Amount</label>
                    <input
                      v-model.number="receivedAmountKHR"
                      type="number"
                      step="1"
                      min="0"
                      placeholder="0"
                      class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <!-- Payment Summary -->
                <div class="bg-slate-50 rounded-lg p-3 space-y-2">
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Total Received (USD)</span>
                    <span class="font-medium">{{
                      formatPrice(totalReceivedUSD)
                    }}</span>
                  </div>

                  <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Remaining (USD)</span>
                    <span
                      :class="[
                        'font-medium',
                        remainingUSD > 0 ? 'text-red-600' : 'text-green-600',
                      ]"
                    >
                      {{ formatPrice(remainingUSD) }}
                    </span>
                  </div>

                  <div class="flex justify-between text-sm">
                    <span class="text-slate-600">Remaining (KHR)</span>
                    <span
                      :class="[
                        'font-medium',
                        remainingKHR > 0 ? 'text-red-600' : 'text-green-600',
                      ]"
                    >
                      ៛{{
                        remainingKHR.toLocaleString("en-US", {
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 0,
                        })
                      }}
                    </span>
                  </div>

                  <!-- Return Amount Section -->
                  <div
                    v-if="returnAmountUSD > 0"
                    class="border-t border-slate-300 pt-2 mt-2"
                  >
                    <div class="flex justify-between text-sm">
                      <span class="text-slate-600 font-medium"
                        >Return (USD)</span
                      >
                      <span class="font-semibold text-blue-600">
                        {{ formatPrice(returnAmountUSD) }}
                      </span>
                    </div>

                    <div class="flex justify-between text-sm">
                      <span class="text-slate-600 font-medium"
                        >Return (KHR)</span
                      >
                      <span class="font-semibold text-blue-600">
                        ៛{{
                          returnAmountKHR.toLocaleString("en-US", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                          })
                        }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex gap-3 pt-2">
                  <button
                    class="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                    @click="_checkout"
                  >
                    Complete Payment
                  </button>
                  <button
                    class="px-4 py-2 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                    @click="showPaymentModal = false"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted, watch } from "vue";
import type { ValueWithRates } from "~/composables/useProviders";

const { providers, calculateDiscount } = useProviders();

const sidebarOpen = ref(false);
const search = ref("");
const selectedDiscountLevel = ref<"none" | "low" | "medium" | "high">("none");
const showPaymentModal = ref(false);

// Exchange rate configuration
const exchangeRate = ref(4000); // 1 USD = 4000 KHR
const receivedAmountUSD = ref(0);
const receivedAmountKHR = ref(0);

// Load exchange rate from localStorage on component mount
onMounted(() => {
  const savedRate = localStorage.getItem("pos-exchange-rate");
  if (savedRate) {
    exchangeRate.value = parseFloat(savedRate);
  }
});

// Watch for exchange rate changes and save to localStorage
watch(exchangeRate, (newRate) => {
  localStorage.setItem("pos-exchange-rate", newRate.toString());
});

// const nav = [
//   "Sale Report",
//   "Sale Transactions",
//   "Stock Tracking",
//   "Products",
//   "Product Category",
//   "Settings",
//   "Users",
// ];
// const cashierNav = ["Sale Today", "Sale History", "Today Sale Report"];

const filteredProviders = computed(() => {
  const q = search.value.trim();
  if (!q) return providers;
  return providers.map((p) => ({
    ...p,
    values: p.values.filter((v) => `${v.value}`.includes(q.replace("$", ""))),
  }));
});

// Cart items
interface Item {
  uid: string;
  provider: string;
  qty: number;
  discountLevel: "none" | "low" | "medium" | "high";
  discountAmount: number;
  originalValue: number;
}
const items = reactive<Item[]>([]);

function addItem(provider: { name: string }, valueItem: ValueWithRates) {
  const discountAmount = calculateDiscount(
    valueItem,
    selectedDiscountLevel.value
  );

  const existing = items.find(
    (i) =>
      i.provider === provider.name &&
      i.originalValue === valueItem.value &&
      i.discountLevel === selectedDiscountLevel.value
  );

  if (existing) {
    existing.qty += 1;
  } else {
    items.push({
      uid: cryptoRandom(),
      provider: provider.name,
      originalValue: valueItem.value,
      qty: 1,
      discountLevel: selectedDiscountLevel.value,
      discountAmount,
    });
  }
}

function remove(idx: number) {
  items.splice(idx, 1);
}
function increment(it: Item) {
  it.qty += 1;
}
function decrement(it: Item) {
  if (it.qty > 1) it.qty -= 1;
}
function clearAll() {
  items.splice(0, items.length);
  receivedAmountUSD.value = 0;
  receivedAmountKHR.value = 0;
}

const subtotal = computed(() =>
  items.reduce((s, i) => s + (i.originalValue - i.discountAmount) * i.qty, 0)
);
const originalTotal = computed(() =>
  items.reduce((s, i) => s + i.originalValue * i.qty, 0)
);
const totalDiscountAmount = computed(() =>
  items.reduce((s, i) => s + i.discountAmount * i.qty, 0)
);

// Exchange rate calculations
const subtotalKHR = computed(() => subtotal.value * exchangeRate.value);
const totalReceivedUSD = computed(
  () => receivedAmountUSD.value + receivedAmountKHR.value / exchangeRate.value
);
const remainingUSD = computed(() =>
  Math.max(0, subtotal.value - totalReceivedUSD.value)
);
const remainingKHR = computed(() => remainingUSD.value * exchangeRate.value);
const returnAmountUSD = computed(() =>
  Math.max(0, totalReceivedUSD.value - subtotal.value)
);
const returnAmountKHR = computed(
  () => returnAmountUSD.value * exchangeRate.value
);

function _checkout() {
  // Replace with your API call
  const payload = {
    items: JSON.parse(JSON.stringify(items)),
    originalTotal: originalTotal.value,
    totalDiscount: totalDiscountAmount.value,
    finalTotal: subtotal.value,
    finalTotalKHR: subtotalKHR.value,
    exchangeRate: exchangeRate.value,
    payment: {
      receivedUSD: receivedAmountUSD.value,
      receivedKHR: receivedAmountKHR.value,
      totalReceivedUSD: totalReceivedUSD.value,
      remainingUSD: remainingUSD.value,
      remainingKHR: remainingKHR.value,
      returnAmountUSD: returnAmountUSD.value,
      returnAmountKHR: returnAmountKHR.value,
    },
  };
  console.log("Checkout →", payload);

  if (remainingUSD.value > 0) {
    alert(
      `Payment incomplete. Remaining: ${money(
        remainingUSD.value
      )} or ៛${remainingKHR.value.toLocaleString("en-US")}`
    );
  } else {
    if (returnAmountUSD.value > 0) {
      alert(
        `Payment complete! Return: ${money(
          returnAmountUSD.value
        )} or ៛${returnAmountKHR.value.toLocaleString("en-US")}`
      );
    } else {
      alert(`Payment complete! Exact amount received.`);
    }
    clearAll();
    showPaymentModal.value = false;
  }
}

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function formatPrice(n: number) {
  // For whole numbers, display without decimals (e.g., $1, $5)
  // For calculated amounts, display with decimals and thousand separators
  if (n === Math.floor(n)) {
    return `$${n.toLocaleString("en-US")}`;
  } else {
    return `$${n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
}

function cryptoRandom() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
</script>

<style>
/* Optional: Icon placeholders so the template looks nice without external icon libs */
.i-lucide-menu::before {
  content: "\2630";
}
.i-lucide-chevron-right::before {
  content: "\203A";
}
.i-lucide-settings::before {
  content: "⚙";
}
</style>
