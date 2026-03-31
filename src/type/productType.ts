export type Category = {
  slug: string
  name: string
  url:  string
}

export type Product = {
  id:          number
  title:       string
  description: string
  price:       number
  thumbnail:   string        // ← dummyjson uses 'thumbnail' not 'image'
  images:      string[]
  category:    string        // dummyjson returns category as a string slug
  rating:      number        // ← dummyjson rating is a plain number, not { rate, count }
  stock:       number
  brand?:      string
  discountPercentage: number
}