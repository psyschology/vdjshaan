// Firebase configuration and initialization
// This would be used in a real implementation with Firebase SDK

export const firebaseConfig = {
  apiKey: "AIzaSyB9hgV5BCLAXQC4-MhcEfadzJCRVcwp8CQ",
  authDomain: "render-27de6.firebaseapp.com",
  databaseURL: "https://render-27de6-default-rtdb.firebaseio.com",
  projectId: "render-27de6",
  storageBucket: "render-27de6.firebasestorage.app",
  messagingSenderId: "401163347854",
  appId: "1:401163347854:web:d95d1a655d256c731766df",
  measurementId: "G-M87PVBCQJN",
}

// Mock Firebase functions for demo
export const mockFirebaseAuth = {
  signInWithEmailAndPassword: async (email: string, password: string) => {
    // Mock authentication
    if (email === "admin@vdjshaan.com" && password === "admin123") {
      return { user: { uid: "mock-admin-uid", email } }
    }
    throw new Error("Invalid credentials")
  },

  signOut: async () => {
    // Mock sign out
    return Promise.resolve()
  },
}

export const mockFirestore = {
  collection: (name: string) => ({
    add: async (data: any) => {
      console.log(`Adding to ${name}:`, data)
      return { id: `mock-${Date.now()}` }
    },

    get: async () => {
      console.log(`Getting from ${name}`)
      return {
        docs: [{ id: "1", data: () => ({ title: "Mock Content", price: 299 }) }],
      }
    },

    doc: (id: string) => ({
      delete: async () => {
        console.log(`Deleting ${id} from ${name}`)
        return Promise.resolve()
      },
    }),
  }),
}

export const mockStorage = {
  ref: (path: string) => ({
    put: async (file: File) => {
      console.log(`Uploading ${file.name} to ${path}`)
      return {
        ref: { getDownloadURL: async () => `https://mock-url.com/${file.name}` },
      }
    },
  }),
}

// Mock payment processing
export const mockCashfreePayment = {
  createOrder: async (amount: number, currency = "INR") => {
    console.log(`Creating Cashfree order for ₹${amount}`)
    return {
      orderId: `order_${Date.now()}`,
      amount,
      currency,
      status: "created",
    }
  },

  processPayment: async (orderId: string) => {
    console.log(`Processing payment for ${orderId}`)
    // Simulate payment processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))
    return {
      orderId,
      status: "success",
      transactionId: `txn_${Date.now()}`,
    }
  },
}
