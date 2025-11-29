import { create } from "zustand"

export interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
  productUrl: string
  status: "draft" | "active" | "scheduled"
  createdAt: Date
}

export interface Schedule {
  id: string
  productId: string
  product: Product
  message: string
  sendDate: Date
  audience: "all" | "recent"
  status: "pending" | "sent" | "paused" | "failed"
  createdAt: Date
}

interface AppState {
  products: Product[]
  schedules: Schedule[]
  user: {
    name: string
    email: string
    avatar: string
    facebookConnected: boolean
  } | null
  addProduct: (product: Product) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  addSchedule: (schedule: Schedule) => void
  updateSchedule: (id: string, schedule: Partial<Schedule>) => void
  deleteSchedule: (id: string) => void
  setUser: (user: AppState["user"]) => void
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Premium Headphones",
    price: 299.99,
    description: "High-quality wireless headphones with noise cancellation",
    image: "/premium-wireless-headphones.png",
    productUrl: "https://example.com/headphones",
    status: "active",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Smart Watch Pro",
    price: 449.99,
    description: "Advanced smartwatch with health monitoring features",
    image: "/smart-watch-fitness-tracker.jpg",
    productUrl: "https://example.com/smartwatch",
    status: "active",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "3",
    name: "Wireless Earbuds",
    price: 149.99,
    description: "Compact earbuds with premium sound quality",
    image: "/wireless-earbuds-case.jpg",
    productUrl: "https://example.com/earbuds",
    status: "scheduled",
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "4",
    name: "Laptop Stand",
    price: 79.99,
    description: "Ergonomic aluminum laptop stand for better posture",
    image: "/aluminum-laptop-stand.jpg",
    productUrl: "https://example.com/stand",
    status: "draft",
    createdAt: new Date("2024-02-10"),
  },
  {
    id: "5",
    name: "Mechanical Keyboard",
    price: 189.99,
    description: "RGB mechanical keyboard with cherry switches",
    image: "/rgb-mechanical-keyboard.jpg",
    productUrl: "https://example.com/keyboard",
    status: "active",
    createdAt: new Date("2024-02-15"),
  },
]

const generateMockSchedules = (products: Product[]): Schedule[] => [
  {
    id: "s1",
    productId: "1",
    product: products[0],
    message: "Hey! Check out our {product_name} for just ${price}! Limited time offer 🔥",
    sendDate: new Date("2024-03-15T10:00:00"),
    audience: "all",
    status: "pending",
    createdAt: new Date("2024-02-20"),
  },
  {
    id: "s2",
    productId: "2",
    product: products[1],
    message: "New arrival alert! The {product_name} is now available. Get yours at ${price}!",
    sendDate: new Date("2024-03-16T14:00:00"),
    audience: "recent",
    status: "pending",
    createdAt: new Date("2024-02-21"),
  },
  {
    id: "s3",
    productId: "3",
    product: products[2],
    message: "Don't miss out on {product_name}! Only ${price} while supplies last.",
    sendDate: new Date("2024-03-10T09:00:00"),
    audience: "all",
    status: "sent",
    createdAt: new Date("2024-02-18"),
  },
  {
    id: "s4",
    productId: "5",
    product: products[4],
    message: "Upgrade your setup with {product_name}! Now just ${price}!",
    sendDate: new Date("2024-03-20T11:00:00"),
    audience: "recent",
    status: "paused",
    createdAt: new Date("2024-02-25"),
  },
]

export const useStore = create<AppState>((set) => ({
  products: mockProducts,
  schedules: generateMockSchedules(mockProducts),
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/professional-avatar.png",
    facebookConnected: true,
  },
  addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
  updateProduct: (id, product) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === id ? { ...p, ...product } : p)),
    })),
  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),
  addSchedule: (schedule) => set((state) => ({ schedules: [...state.schedules, schedule] })),
  updateSchedule: (id, schedule) =>
    set((state) => ({
      schedules: state.schedules.map((s) => (s.id === id ? { ...s, ...schedule } : s)),
    })),
  deleteSchedule: (id) =>
    set((state) => ({
      schedules: state.schedules.filter((s) => s.id !== id),
    })),
  setUser: (user) => set({ user }),
}))
