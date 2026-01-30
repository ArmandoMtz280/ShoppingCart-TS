export type Item = {
    id: number;
    name: string;
    image: string;
    description: string;
    price: number;
}

export type CartItem = Item & {
    quantity: number;
}

// Pick se trae las propiedades que se requieran
  // export type CartItem = Pick<Item, 'id' | 'price'> & {
  //     quantity: number;
  // }


// Omit no trae las propiedades q se indican a diferencia se Pick
  // export type CartItem = Omit<Item, 'image' | 'description' | 'price'> & {
  //     quantity: number;
  // }
