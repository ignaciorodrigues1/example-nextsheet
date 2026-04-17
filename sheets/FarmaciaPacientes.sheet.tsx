import { defineSheet, Sheet, Column, Header, Row, Cell, Section } from 'nextsheet'

/**
 * Base de clientes / pacientes — clave de enlace: DNI (único por persona).
 */
export default defineSheet('Pacientes', () => (
  <Sheet>
    <Header
      title="Pacientes y clientes"
      subtitle="Farmacia San Martín — datos de contacto y obra social. Las ventas y facturas enlazan por DNI."
    />

    <Column name="dni"          type="string"   primary required />
    <Column name="nombre"       type="string"   required />
    <Column name="telefono"    type="string"   />
    <Column name="obra_social" type="string"   />
    <Column name="email"       type="string"   />
    <Column name="domicilio"   type="string"   />
    <Column name="alta"        type="date"     />

    <Section title="Activos">
      <Row>
        <Cell>27-12345678-3</Cell>
        <Cell>María Elena Gómez</Cell>
        <Cell>+54 11 4122-8891</Cell>
        <Cell>OSDE 310</Cell>
        <Cell>megomez@mail.com</Cell>
        <Cell>Av. Corrientes 4500, CABA</Cell>
        <Cell>2024-06-12</Cell>
      </Row>
      <Row>
        <Cell>20-33445566-7</Cell>
        <Cell>Juan Pablo Ríos</Cell>
        <Cell>+54 11 5533-1020</Cell>
        <Cell>Swiss Medical</Cell>
        <Cell>jprios@mail.com</Cell>
        <Cell>Olivos, Buenos Aires</Cell>
        <Cell>2023-11-02</Cell>
      </Row>
      <Row>
        <Cell>23-98765432-1</Cell>
        <Cell>Ana Lucía Ferreyra</Cell>
        <Cell>+54 341 555-7788</Cell>
        <Cell>PAMI</Cell>
        <Cell>aferreyra@mail.com</Cell>
        <Cell>Rosario, Santa Fe</Cell>
        <Cell>2025-01-20</Cell>
      </Row>
      <Row>
        <Cell>27-44556677-4</Cell>
        <Cell>Carlos M. Benítez</Cell>
        <Cell>+54 11 6677-3344</Cell>
        <Cell>Particular</Cell>
        <Cell>cbenitez@mail.com</Cell>
        <Cell>Villa Urquiza, CABA</Cell>
        <Cell>2022-08-05</Cell>
      </Row>
      <Row>
        <Cell>20-11223344-0</Cell>
        <Cell>Laura Vidal</Cell>
        <Cell>+54 221 444-9900</Cell>
        <Cell>Galeno</Cell>
        <Cell>lvidal@mail.com</Cell>
        <Cell>La Plata, Buenos Aires</Cell>
        <Cell>2024-03-18</Cell>
      </Row>
    </Section>
  </Sheet>
))
