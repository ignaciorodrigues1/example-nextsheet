import { defineSheet, Sheet, Column, Formula, Header, Row, Cell, Section } from 'nextsheet'

/** URLs de referencia (embalaje / comprimidos) para demo de troquel en celda vía =IMAGE(...) en Excel 365. */
const IMG_IBU =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Ibuprofen_tablets.jpg/320px-Ibuprofen_tablets.jpg'
const IMG_PARA =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Paracetamol.jpg/320px-Paracetamol.jpg'
const IMG_AMOX =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Amoxicillin.jpg/320px-Amoxicillin.jpg'
const IMG_MET =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Metformin_pills.jpg/320px-Metformin_pills.jpg'
const IMG_ENA =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Enalapril.jpg/320px-Enalapril.jpg'

/**
 * Ventas con identificación de medicamento y troquel / trazabilidad.
 * Columna "vista_troquel": fórmula IMAGE(url_troquel) — ver imagen en Excel/Microsoft 365.
 */
export default defineSheet('Ventas', () => (
  <Sheet>
    <Header
      title="Ventas con troquel"
      subtitle="Cada línea enlaza al paciente por DNI. url_troquel + vista_troquel (IMAGE) muestran referencia visual del medicamento en Excel 365."
    />

    <Column name="id"            type="number"   primary />
    <Column name="fecha"         type="date"     required />
    <Column name="dni"           type="string"   required />
    <Column name="medicamento"   type="string"   required />
    <Column name="troquel"       type="string"   required />
    <Column name="cantidad"      type="number"   required />
    <Column name="precio_unit"   type="currency" currency="ARS" />
    <Column
      name="subtotal"
      type="currency"
      currency="ARS"
      formula={({ cantidad, precio_unit }) => <Formula>{cantidad} * {precio_unit}</Formula>}
    />
    <Column name="costo_unit"    type="currency" currency="ARS" />
    <Column
      name="margen_linea"
      type="currency"
      currency="ARS"
      formula={({ cantidad, precio_unit, costo_unit }) => (
        <Formula>{cantidad} * ({precio_unit} - {costo_unit})</Formula>
      )}
    />
    <Column name="url_troquel"   type="string"   />
    <Column
      name="vista_troquel"
      type="string"
      formula={({ url_troquel }) => <Formula>IMAGE({url_troquel})</Formula>}
    />

    <Section title="Enero 2026">
      <Row>
        <Cell>1</Cell>
        <Cell>2026-01-05</Cell>
        <Cell>27-12345678-3</Cell>
        <Cell>Ibuprofeno 400mg x30</Cell>
        <Cell>TRQ-2024-001847</Cell>
        <Cell>2</Cell>
        <Cell>2100</Cell>
        <Cell />
        <Cell>1200</Cell>
        <Cell />
        <Cell>{IMG_IBU}</Cell>
        <Cell />
      </Row>
      <Row>
        <Cell>2</Cell>
        <Cell>2026-01-06</Cell>
        <Cell>20-33445566-7</Cell>
        <Cell>Paracetamol 500mg x20</Cell>
        <Cell>TRQ-2024-003291</Cell>
        <Cell>1</Cell>
        <Cell>1500</Cell>
        <Cell />
        <Cell>850</Cell>
        <Cell />
        <Cell>{IMG_PARA}</Cell>
        <Cell />
      </Row>
      <Row>
        <Cell>3</Cell>
        <Cell>2026-01-08</Cell>
        <Cell>23-98765432-1</Cell>
        <Cell>Amoxicilina 500mg x21</Cell>
        <Cell>TRQ-2024-009120</Cell>
        <Cell>1</Cell>
        <Cell>5600</Cell>
        <Cell />
        <Cell>3200</Cell>
        <Cell />
        <Cell>{IMG_AMOX}</Cell>
        <Cell />
      </Row>
    </Section>

    <Section title="Febrero 2026">
      <Row>
        <Cell>4</Cell>
        <Cell>2026-02-02</Cell>
        <Cell>27-44556677-4</Cell>
        <Cell>Metformina 850mg x60</Cell>
        <Cell>TRQ-2024-021901</Cell>
        <Cell>2</Cell>
        <Cell>3700</Cell>
        <Cell />
        <Cell>2100</Cell>
        <Cell />
        <Cell>{IMG_MET}</Cell>
        <Cell />
      </Row>
      <Row>
        <Cell>5</Cell>
        <Cell>2026-02-10</Cell>
        <Cell>27-12345678-3</Cell>
        <Cell>Enalapril 10mg x30</Cell>
        <Cell>TRQ-2024-015023</Cell>
        <Cell>1</Cell>
        <Cell>1900</Cell>
        <Cell />
        <Cell>1100</Cell>
        <Cell />
        <Cell>{IMG_ENA}</Cell>
        <Cell />
      </Row>
      <Row>
        <Cell>6</Cell>
        <Cell>2026-02-14</Cell>
        <Cell>20-11223344-0</Cell>
        <Cell>Ibuprofeno 400mg x30</Cell>
        <Cell>TRQ-2024-001847</Cell>
        <Cell>1</Cell>
        <Cell>2100</Cell>
        <Cell />
        <Cell>1200</Cell>
        <Cell />
        <Cell>{IMG_IBU}</Cell>
        <Cell />
      </Row>
    </Section>
  </Sheet>
))
