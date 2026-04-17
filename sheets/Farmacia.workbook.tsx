import { workbook } from 'nextsheet'

import pacientes from './FarmaciaPacientes.sheet'
import ventas from './FarmaciaVentas.sheet'
import facturas from './FarmaciaFacturas.sheet'
import reportes from './FarmaciaReportes.sheet'
import stock from './FarmaciaStock.sheet'

/**
 * Caso de uso farmacia: pacientes (DNI), ventas con troquel + vista IMAGE,
 * facturas, inventario y reportes con gráficos.
 *
 * Dev: `pnpm run dev:farmacia` desde examples/invoices
 */
export default workbook('Farmacia San Martín', [
  pacientes,
  ventas,
  facturas,
  stock,
  reportes,
])
