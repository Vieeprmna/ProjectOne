<template>
  <div class="sales-dashboard">
    <!-- Header -->
    <div class="dashboard-header">
      <h1>Dashboard Penjualan</h1>
      <div class="header-actions">
        <select v-model="selectedPeriod" class="period-selector">
          <option value="bulanan">Bulanan</option>
          <option value="mingguan">Mingguan</option>
          <option value="harian">Harian</option>
        </select>
        <button class="export-btn">Export</button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Total Penjualan</span>
        </div>
        <div class="stat-value">Rp {{ formatCurrency(totalSales) }}</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Jumlah Transaksi</span>
          <span class="stat-icon">📊</span>
        </div>
        <div class="stat-value">{{ totalTransactions }}</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Rata-rata Transaksi</span>
        </div>
        <div class="stat-value">Rp {{ formatCurrency(avgTransaction) }}</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Produk Terjual</span>
          <span class="stat-icon">📦</span>
        </div>
        <div class="stat-value">{{ totalProducts }}</div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="charts-row">
      <!-- Sales Trend Chart -->
      <div class="chart-container">
        <h3>Tren Penjualan</h3>
        <div class="chart-placeholder">
          <svg viewBox="0 0 400 200" class="line-chart">
            <!-- Grid lines -->
            <g class="grid">
              <line
                x1="50"
                y1="20"
                x2="50"
                y2="180"
                stroke="#e5e7eb"
                stroke-width="1"
              />
              <line
                x1="50"
                y1="180"
                x2="380"
                y2="180"
                stroke="#e5e7eb"
                stroke-width="1"
              />
              <line
                x1="50"
                y1="140"
                x2="380"
                y2="140"
                stroke="#f3f4f6"
                stroke-width="1"
              />
              <line
                x1="50"
                y1="100"
                x2="380"
                y2="100"
                stroke="#f3f4f6"
                stroke-width="1"
              />
              <line
                x1="50"
                y1="60"
                x2="380"
                y2="60"
                stroke="#f3f4f6"
                stroke-width="1"
              />
            </g>

            <!-- Y-axis labels -->
            <g class="y-labels">
              <text x="40" y="185" font-size="12" fill="#6b7280">0</text>
              <text x="25" y="145" font-size="12" fill="#6b7280">250</text>
              <text x="25" y="105" font-size="12" fill="#6b7280">500</text>
              <text x="25" y="65" font-size="12" fill="#6b7280">750</text>
              <text x="15" y="25" font-size="12" fill="#6b7280">1000</text>
            </g>

            <!-- Line chart -->
            <polyline
              points="50,160 80,140 110,155 140,135 170,120 200,110 230,100 260,90 290,85 320,75 350,70 380,65"
              fill="none"
              stroke="#3b82f6"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Data points -->
            <circle cx="50" cy="160" r="4" fill="#3b82f6" />
            <circle cx="80" cy="140" r="4" fill="#3b82f6" />
            <circle cx="110" cy="155" r="4" fill="#3b82f6" />
            <circle cx="140" cy="135" r="4" fill="#3b82f6" />
            <circle cx="170" cy="120" r="4" fill="#3b82f6" />
            <circle cx="200" cy="110" r="4" fill="#3b82f6" />
            <circle cx="230" cy="100" r="4" fill="#3b82f6" />
            <circle cx="260" cy="90" r="4" fill="#3b82f6" />
            <circle cx="290" cy="85" r="4" fill="#3b82f6" />
            <circle cx="320" cy="75" r="4" fill="#3b82f6" />
            <circle cx="350" cy="70" r="4" fill="#3b82f6" />
            <circle cx="380" cy="65" r="4" fill="#3b82f6" />

            <!-- X-axis labels -->
            <g class="x-labels">
              <text x="45" y="195" font-size="10" fill="#6b7280">1</text>
              <text x="105" y="195" font-size="10" fill="#6b7280">5</text>
              <text x="165" y="195" font-size="10" fill="#6b7280">10</text>
              <text x="225" y="195" font-size="10" fill="#6b7280">15</text>
              <text x="285" y="195" font-size="10" fill="#6b7280">20</text>
              <text x="345" y="195" font-size="10" fill="#6b7280">25</text>
              <text x="375" y="195" font-size="10" fill="#6b7280">30</text>
            </g>
          </svg>
        </div>
      </div>

      <!-- Product Sales Chart -->
      <div class="chart-container">
        <h3>Produk Terjual</h3>
        <div class="bar-chart">
          <div class="bar-item">
            <div class="bar-label">Best Seller</div>
            <div class="bar-container">
              <div
                class="bar"
                style="width: 90%; background-color: #3b82f6"
              ></div>
            </div>
            <div class="bar-value">180</div>
          </div>
          <div class="bar-item">
            <div class="bar-label">Kategori Atas</div>
            <div class="bar-container">
              <div
                class="bar"
                style="width: 75%; background-color: #3b82f6"
              ></div>
            </div>
            <div class="bar-value">150</div>
          </div>
          <div class="bar-item">
            <div class="bar-label">Best Seller V2</div>
            <div class="bar-container">
              <div
                class="bar"
                style="width: 60%; background-color: #3b82f6"
              ></div>
            </div>
            <div class="bar-value">120</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tables Row -->
    <div class="tables-row">
      <!-- Recent Transactions -->
      <div class="table-container">
        <h3>Transaksi Terbaru</h3>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Kode</th>
                <th>Barang</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="transaction in recentTransactions"
                :key="transaction.id"
              >
                <td>{{ formatDate(transaction.date) }}</td>
                <td>{{ transaction.code }}</td>
                <td>{{ transaction.item }}</td>
                <td>{{ transaction.qty }}</td>
                <td>{{ formatCurrency(transaction.total) }}</td>
                <td>
                  <span
                    class="status-badge"
                    :class="transaction.status.toLowerCase()"
                  >
                    {{ transaction.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Best Selling Products -->
      <div class="table-container">
        <h3>Produk Terlaris</h3>
        <div class="product-list">
          <div
            v-for="product in bestProducts"
            :key="product.id"
            class="product-item"
          >
            <div class="product-info">
              <div class="product-name">{{ product.name }}</div>
              <div class="product-subtitle">{{ product.subtitle }}</div>
            </div>
            <div class="product-sales">
              <div class="sales-count">{{ product.sales }}</div>
              <div class="sales-label">{{ product.unit }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SalesDashboard',
  data() {
    return {
      selectedPeriod: 'bulanan',
      totalSales: 12500000,
      totalTransactions: 120,
      avgTransaction: 104000,
      totalProducts: 350,
      recentTransactions: [
        {
          id: 1,
          date: '2023-09-18',
          code: 'TRX001',
          item: 'Kopi Hitam',
          qty: 2,
          total: 40000,
          status: 'Sukses',
        },
        {
          id: 2,
          date: '2023-09-18',
          code: 'TRX002',
          item: 'Roti Gandum',
          qty: 1,
          total: 25000,
          status: 'Sukses',
        },
        {
          id: 3,
          date: '2023-09-16',
          code: 'TRX003',
          item: 'Kopi Hitam',
          qty: 5,
          total: 75000,
          status: 'Sukses',
        },
      ],
      bestProducts: [
        {
          id: 1,
          name: 'Produk Terlaris',
          subtitle: 'Produk terbaik bulan ini',
          sales: 180,
          unit: 'terjual',
        },
        {
          id: 2,
          name: 'Produk Kategori',
          subtitle: 'Kategori terpopuler',
          sales: 150,
          unit: 'item',
        },
      ],
    }
  },
  methods: {
    formatCurrency(amount) {
      return new Intl.NumberFormat('id-ID').format(amount)
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })
    },
  },
}
</script>

<style scoped>
.sales-dashboard {
  padding: 24px;
  background-color: #f8fafc;
  min-height: 100vh;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.dashboard-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.period-selector {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: white;
  font-size: 14px;
  color: #374151;
}

.export-btn {
  padding: 8px 16px;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.export-btn:hover {
  background-color: #2563eb;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
}

.stat-icon {
  font-size: 16px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
}

.charts-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.chart-container {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.chart-container h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
}

.chart-placeholder {
  height: 200px;
}

.line-chart {
  width: 100%;
  height: 100%;
}

.bar-chart {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bar-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bar-label {
  font-size: 12px;
  color: #6b7280;
  min-width: 80px;
  text-align: right;
}

.bar-container {
  flex: 1;
  height: 24px;
  background-color: #f3f4f6;
  border-radius: 4px;
  overflow: hidden;
}

.bar {
  height: 100%;
  transition: width 0.3s ease;
  border-radius: 4px;
}

.bar-value {
  font-size: 12px;
  color: #374151;
  font-weight: 600;
  min-width: 30px;
}

.tables-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}

.table-container {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.table-container h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
}

.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  padding: 12px 8px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #e5e7eb;
}

.data-table td {
  padding: 12px 8px;
  font-size: 14px;
  color: #374151;
  border-bottom: 1px solid #f3f4f6;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.sukses {
  background-color: #dcfce7;
  color: #166534;
}

.product-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}

.product-item:last-child {
  border-bottom: none;
}

.product-info {
  flex: 1;
}

.product-name {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.product-subtitle {
  font-size: 12px;
  color: #6b7280;
}

.product-sales {
  text-align: right;
}

.sales-count {
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
}

.sales-label {
  font-size: 12px;
  color: #6b7280;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .charts-row,
  .tables-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .sales-dashboard {
    padding: 16px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-header {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }

  .header-actions {
    justify-content: space-between;
  }
}
</style>
