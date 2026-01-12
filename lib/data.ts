import Papa from 'papaparse'
import { readFileSync } from 'fs'
import { join } from 'path'

export interface PerformanceMetric {
  date: string
  response_time_ms: number
  throughput_req_per_sec: number
  error_rate_pct: number
  cpu_usage_pct: number
  memory_usage_pct: number
  uptime_pct: number
}

export interface SalesData {
  date: string
  revenue: number
  orders: number
  customers: number
  avg_order_value: number
}

export interface UserMetric {
  date: string
  active_users: number
  new_users: number
  returning_users: number
  session_duration: number
  page_views: number
  bounce_rate: number
}

function parseCSV<T>(filePath: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    try {
      const fileContent = readFileSync(filePath, 'utf-8')
      Papa.parse<T>(fileContent, {
        header: true,
        skipEmptyLines: true,
        transform: (value, field) => {
          // Convert numeric fields
          const numericFields = [
            'response_time_ms',
            'throughput_req_per_sec',
            'error_rate_pct',
            'cpu_usage_pct',
            'memory_usage_pct',
            'uptime_pct',
            'revenue',
            'orders',
            'customers',
            'avg_order_value',
            'active_users',
            'new_users',
            'returning_users',
            'session_duration',
            'page_views',
            'bounce_rate',
          ]
          if (numericFields.includes(field)) {
            return parseFloat(value) || 0
          }
          return value
        },
        complete: (results) => {
          resolve(results.data as T[])
        },
        error: (error) => {
          reject(error)
        },
      })
    } catch (error) {
      reject(error)
    }
  })
}

export async function loadPerformanceMetrics(): Promise<PerformanceMetric[]> {
  const filePath = join(process.cwd(), 'data', 'performance-metrics.csv')
  return parseCSV<PerformanceMetric>(filePath)
}

export async function loadSalesData(): Promise<SalesData[]> {
  const filePath = join(process.cwd(), 'data', 'sales-data.csv')
  return parseCSV<SalesData>(filePath)
}

export async function loadUserMetrics(): Promise<UserMetric[]> {
  const filePath = join(process.cwd(), 'data', 'user-metrics.csv')
  return parseCSV<UserMetric>(filePath)
}
