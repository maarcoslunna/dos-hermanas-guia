export type TipoPlato = 'platos' | 'dulces'

export type Plato = {
  id: number
  tipo: TipoPlato
  nombre: string
  etiqueta: string
  descripcion: string
}

export const nombresTipo: Record<TipoPlato, string> = {
  platos: 'Platos',
  dulces: 'Dulces',
}

export const platos: Plato[] = [
  {
    id: 1,
    tipo: 'platos',
    nombre: 'Sopeao de gazpacho',
    etiqueta: 'De primavera a otoño',
    descripcion:
      'La versión nazarena del gazpacho: se sirve sobre trocitos de pan con uvas y melón, con un chorrito de aceite de oliva y el zumo de tomate.',
  },
  {
    id: 2,
    tipo: 'platos',
    nombre: 'Caracoles',
    etiqueta: 'Mayo y junio',
    descripcion:
      'Tradición de final de primavera. Se toman también «en sopeao»: con trocitos de pan, un poco de aceite, los caracoles y su caldo.',
  },
  {
    id: 3,
    tipo: 'platos',
    nombre: 'Pescaíto frito',
    etiqueta: 'Verano',
    descripcion:
      'Variado de pescado enharinado y frito en abundante aceite de oliva. Da nombre al «Pescaíto», la noche que abre la Feria de Mayo.',
  },
  {
    id: 4,
    tipo: 'platos',
    nombre: 'Papas aliñás',
    etiqueta: 'Verano',
    descripcion:
      'Patatas cocidas con pimientos, cebolla, atún o huevo duro, aliñadas con aceite, sal y vinagre. Suelen acompañar a las ensaladillas, los salpicones y las ensaladas.',
  },
  {
    id: 5,
    tipo: 'platos',
    nombre: 'Puchero en colorao',
    etiqueta: 'Invierno',
    descripcion:
      'Caldo de tocino, morcilla y carne, sobre todo de cerdo, con garbanzos y pimentón, acompañado de verduras como acelgas o berzas.',
  },
  {
    id: 6,
    tipo: 'platos',
    nombre: 'Cabrillas en salsa sopeada',
    etiqueta: 'Invierno',
    descripcion:
      'Caracoles pequeños con una salsa de tomate hecha con pan y pimentón. Es un plato muy demandado en la temporada fría.',
  },
  {
    id: 7,
    tipo: 'platos',
    nombre: 'Tarbinas de bacalao',
    etiqueta: 'Cuaresma y Semana Santa',
    descripcion:
      'Buñuelos de bacalao con ajo y pimentón en la masa. Se toman junto a las espinacas con garbanzos.',
  },
  {
    id: 8,
    tipo: 'platos',
    nombre: 'Caldereta de pavo',
    etiqueta: 'Navidad',
    descripcion: 'Se sirve con picatostes, jamón y huevo picado.',
  },
  {
    id: 9,
    tipo: 'platos',
    nombre: 'Arroces con caza menor',
    etiqueta: 'Cocina de caza y marisma',
    descripcion:
      'Fruto de la tradición cazadora del pueblo y de los arrozales de la marisma: arroz con conejo, palomas y otras aves.',
  },
  {
    id: 10,
    tipo: 'platos',
    nombre: 'Guisos de siempre',
    etiqueta: 'Muy habituales',
    descripcion:
      'Carne con tomate, menudo (callos), estofados de ternera y papas guisas: patatas cocidas en caldo con chocos, o con costillas y carne.',
  },
  {
    id: 11,
    tipo: 'platos',
    nombre: 'Aceitunas',
    etiqueta: 'Para tapear',
    descripcion:
      'El pueblo tiene gran peso en el comercio de aceituna de mesa, así que no faltan en el tapeo: cocidas o aliñadas, en variedades como gordal, manzanilla o machacada.',
  },
  {
    id: 12,
    tipo: 'dulces',
    nombre: 'Hojuelas, pestiños y torrijas',
    etiqueta: 'Cuaresma, Semana Santa y Navidad',
    descripcion:
      'Repostería casera que recuerda a los dulces de tradición árabe, con la miel como ingrediente principal.',
  },
  {
    id: 13,
    tipo: 'dulces',
    nombre: 'Espoleá (o poleá)',
    etiqueta: 'Dulce casero',
    descripcion:
      'Preparado de agua y harina con sal, matalahúva y azúcar, que se acompaña con picatostes. Se puede aromatizar con anís o canela, o tomar con fruta.',
  },
  {
    id: 14,
    tipo: 'dulces',
    nombre: 'Dulces del convento de San José',
    etiqueta: 'Dulces artesanos',
    descripcion:
      'En el convento de San José, de las monjas Carmelitas Descalzas, se pueden comprar dulces artesanos.',
  },
]