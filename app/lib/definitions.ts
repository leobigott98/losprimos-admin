// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// For simplicity of teaching, we're manually defining these types.
// However, these types are generated automatically if you're using an ORM such as Prisma.

//declarar modelo de data nombre tabla campo:tipo
export type Cliente = {
  cliente_id: number;
  cliente_nombre: string;
  status_valor: number;
  creado: Date;
}

export type ClienteTable = {
  total_paid: number;
  phone: string,
  n_orders: number,
  cliente_nombre: string | null,
  created_at: Date | null
}

export type Menu = {
  menu_id: number;
  rest_nombre: string;
  menu_descripcion: string;
  menu_precio: number;
  categoria_nombre: string;
  menu_producto: string;
  menu_cod: string;
  status_nombre: string;
  status_valor: number;
  creado: Date;
  actualizado: Date;
}

export type Ordenes = {
  orden_id: number;
  orden_num: number;
  orden_fecha: Date;
  cliente_telefono: string;
  orden_detalle: string;
  orden_total: number;
  orden_status: string;
  status_nombre: string;
  create_at: Date;
}

export type OrdenesTable = {
  id: string;
  name: string;
  order_num: number;
  created_at: Date;
  phone: string;
  detail: string;
  amount: number;
  status: string | null;
  status_valor: number;
  payment: string | null;
  image: string | null;
} 

export type Sabores = {
  sabor_id: number;
  sabor_nombre: string;
  sabor_disponible: number;
  sabor_categoria: 'normal' | 'premium';
  creado: Date;
  actualizado: Date | null;
  sabor_codebot: string
}

export type Zonas = {
  zona_id: number;
  zona_cod: string;
  zona_nombre: string;
  zona_precio: number;
  status_valor: number;
  create_at: Date;
  actualizado: Date | null;
}

export type Status = {
  status_id: number;
  status_tipo: string;
  status_valor: number;
  status_nombre: string;
  status_descripcion: Date;
  creado: Date;
}

export type Usuarios = {
  usuario_id: number;
  usuario_nombre: string;
  usuario_apellido: string;
  usuario_email: string;
  usuario_clave: string;
  status_valor: number;
  creado: Date;
  actualizado: Date;
}

export type Revenue = {
  hour: string;
  orders: number;
};

export type LatestInvoice = {
  id: string;
  name: string;
  phone: string;
  amount: string;
};

// The database returns a number for amount, but we later format it to a string with the formatCurrency function
export type LatestInvoiceRaw = Omit<LatestInvoice, 'amount'> & {
  amount: number;
};

export type InvoicesTable = {
  id: string;
  customer_id: string;
  name: string;
  email: string;
  image_url: string;
  date: string;
  amount: number;
  status: 'pending' | 'paid';
};

export type CustomerField = {
  id: string;
  name: string;
};

export type InvoiceForm = {
  id: string;
  customer_id: string;
  amount: number;
  status: 'pending' | 'paid';
};
