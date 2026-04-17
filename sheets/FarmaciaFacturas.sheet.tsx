import { defineSheet, Sheet, Column, Formula, Header, Row, Cell, Section } from 'nextsheet'

/**
 * Facturación — relación con pacientes por DNI (mismo formato que hoja Pacientes).
 */
export default defineSheet('Facturas', () => (
  <Sheet>
    <Header
      title="Facturas"
      subtitle="Comprobantes de venta — IVA 21% sobre neto. Cliente identificado por DNI."
    />

    <Column name="nro"          type="string"   primary />
    <Column name="fecha"        type="date"     required />
    <Column name="dni"          type="string"   required />
    <Column name="cliente"      type="string"   required />
    <Column name="neto"         type="currency" currency="ARS" />
    <Column
      name="iva"
      type="currency"
      currency="ARS"
      formula={({ neto }) => <Formula>{neto} * 0.21</Formula>}
    />
    <Column
      name="total"
      type="currency"
      currency="ARS"
      formula={({ neto }) => <Formula>{neto} * 1.21</Formula>}
    />
    <Column name="medio_pago"   type="string"   />
    <Column name="estado"       type="string"   />
    <Column name="notas"        type="string"   />

    <Section title="Emitidas">
      <Row>
        <Cell>A-0001-00001234</Cell>
        <Cell>2026-01-05</Cell>
        <Cell>27-12345678-3</Cell>
        <Cell>María Elena Gómez</Cell>
        <Cell>4200</Cell>
        <Cell />
        <Cell />
        <Cell>Tarjeta</Cell>
        <Cell>Pagada</Cell>
        <Cell>Venta #1 Ibuprofeno x2</Cell>
      </Row>
      <Row>
        <Cell>A-0001-00001235</Cell>
        <Cell>2026-01-06</Cell>
        <Cell>20-33445566-7</Cell>
        <Cell>Juan Pablo Ríos</Cell>
        <Cell>1500</Cell>
        <Cell />
        <Cell />
        <Cell>Efectivo</Cell>
        <Cell>Pagada</Cell>
        <Cell>Venta #2 Paracetamol</Cell>
      </Row>
      <Row>
        <Cell>A-0001-00001236</Cell>
        <Cell>2026-01-08</Cell>
        <Cell>23-98765432-1</Cell>
        <Cell>Ana Lucía Ferreyra</Cell>
        <Cell>5600</Cell>
        <Cell />
        <Cell />
        <Cell>Transferencia</Cell>
        <Cell>Pagada</Cell>
        <Cell>Venta #3 Amoxicilina</Cell>
      </Row>
      <Row>
        <Cell>A-0001-00001250</Cell>
        <Cell>2026-02-02</Cell>
        <Cell>27-44556677-4</Cell>
        <Cell>Carlos M. Benítez</Cell>
        <Cell>7400</Cell>
        <Cell />
        <Cell />
        <Cell>Tarjeta</Cell>
        <Cell>Pagada</Cell>
        <Cell>Venta #4 Metformina x2</Cell>
      </Row>
      <Row>
        <Cell>A-0001-00001251</Cell>
        <Cell>2026-02-10</Cell>
        <Cell>27-12345678-3</Cell>
        <Cell>María Elena Gómez</Cell>
        <Cell>1900</Cell>
        <Cell />
        <Cell />
        <Cell>Efectivo</Cell>
        <Cell>Pagada</Cell>
        <Cell>Venta #5 Enalapril</Cell>
      </Row>
    </Section>
  </Sheet>
))
