import { defineSheet, Sheet, Column, Formula, Header, Row, Cell, Section, Chart, ChartSeries } from 'nextsheet'

export default defineSheet('Stock', () => (
  <Sheet>
    <Header
      title="Stock Farmacia"
      subtitle="Inventario de productos — Farmacia San Martín"
    />

    <Column name="id"            type="number"   primary />
    <Column name="producto"      type="string"   required />
    <Column name="laboratorio"   type="string"   />
    <Column name="presentacion"  type="string"   />
    <Column name="lote"          type="string"   required />
    <Column name="vencimiento"   type="date"     />
    <Column name="stock"         type="number"   required />
    <Column name="stock_minimo"  type="number"   default={10} />
    <Column name="precio_costo"  type="currency" currency="ARS" />
    <Column name="precio_venta"  type="currency" currency="ARS" />
    <Column
      name="margen"
      type="percent"
      formula={({ precio_venta, precio_costo }) => (
        <Formula>{precio_venta} / {precio_costo} - 1</Formula>
      )}
    />

    <Section title="Analgésicos y Antiinflamatorios">
      <Row><Cell>1</Cell><Cell>Ibuprofeno 400mg x30</Cell><Cell>Bago</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-001847</Cell><Cell>2026-08-01</Cell><Cell>85</Cell><Cell>20</Cell><Cell>1200</Cell><Cell>2100</Cell><Cell /></Row>
      <Row><Cell>2</Cell><Cell>Paracetamol 500mg x20</Cell><Cell>Gador</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-003291</Cell><Cell>2026-11-15</Cell><Cell>120</Cell><Cell>30</Cell><Cell>850</Cell><Cell>1500</Cell><Cell /></Row>
      <Row><Cell>3</Cell><Cell>Diclofenac 50mg x20</Cell><Cell>Roemmers</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-005512</Cell><Cell>2026-06-30</Cell><Cell>45</Cell><Cell>20</Cell><Cell>980</Cell><Cell>1750</Cell><Cell /></Row>
      <Row><Cell>4</Cell><Cell>Aspirina 500mg x20</Cell><Cell>Bayer</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-007834</Cell><Cell>2027-01-20</Cell><Cell>8</Cell><Cell>15</Cell><Cell>720</Cell><Cell>1300</Cell><Cell /></Row>
    </Section>

    <Section title="Antibióticos">
      <Row><Cell>5</Cell><Cell>Amoxicilina 500mg x21</Cell><Cell>Pfizer</Cell><Cell>Cápsulas</Cell><Cell>TRQ-2024-009120</Cell><Cell>2026-09-10</Cell><Cell>32</Cell><Cell>15</Cell><Cell>3200</Cell><Cell>5600</Cell><Cell /></Row>
      <Row><Cell>6</Cell><Cell>Azitromicina 500mg x3</Cell><Cell>Gador</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-011456</Cell><Cell>2026-12-05</Cell><Cell>18</Cell><Cell>10</Cell><Cell>4100</Cell><Cell>7200</Cell><Cell /></Row>
      <Row><Cell>7</Cell><Cell>Ciprofloxacina 500mg x10</Cell><Cell>Bago</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-013789</Cell><Cell>2026-07-18</Cell><Cell>5</Cell><Cell>10</Cell><Cell>3600</Cell><Cell>6300</Cell><Cell /></Row>
    </Section>

    <Section title="Cardiovascular">
      <Row><Cell>8</Cell><Cell>Enalapril 10mg x30</Cell><Cell>Roemmers</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-015023</Cell><Cell>2027-03-14</Cell><Cell>60</Cell><Cell>25</Cell><Cell>1100</Cell><Cell>1900</Cell><Cell /></Row>
      <Row><Cell>9</Cell><Cell>Atenolol 50mg x30</Cell><Cell>Gador</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-017345</Cell><Cell>2027-02-28</Cell><Cell>42</Cell><Cell>20</Cell><Cell>1300</Cell><Cell>2200</Cell><Cell /></Row>
      <Row><Cell>10</Cell><Cell>Losartan 50mg x30</Cell><Cell>Bago</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-019678</Cell><Cell>2027-05-10</Cell><Cell>55</Cell><Cell>25</Cell><Cell>1500</Cell><Cell>2600</Cell><Cell /></Row>
    </Section>

    <Section title="Diabetes">
      <Row><Cell>11</Cell><Cell>Metformina 850mg x60</Cell><Cell>Montpellier</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-021901</Cell><Cell>2027-04-22</Cell><Cell>38</Cell><Cell>20</Cell><Cell>2100</Cell><Cell>3700</Cell><Cell /></Row>
      <Row><Cell>12</Cell><Cell>Glibenclamida 5mg x30</Cell><Cell>Gador</Cell><Cell>Comprimidos</Cell><Cell>TRQ-2024-024234</Cell><Cell>2026-10-30</Cell><Cell>22</Cell><Cell>15</Cell><Cell>1800</Cell><Cell>3200</Cell><Cell /></Row>
      <Row><Cell>13</Cell><Cell>Insulina Glargina 100UI/ml</Cell><Cell>Sanofi</Cell><Cell>Pluma 3ml</Cell><Cell>TRQ-2024-026567</Cell><Cell>2025-12-15</Cell><Cell>12</Cell><Cell>8</Cell><Cell>18500</Cell><Cell>32000</Cell><Cell /></Row>
    </Section>

    {/* Stock actual por categoría */}
    <Chart
      type="bar"
      title="Stock por Categoría"
      xAxis="producto"
      showLegend={false}
      width={900}
      height={300}
    >
      <ChartSeries
        name="Unidades en Stock"
        data={[85, 120, 45, 8, 32, 18, 5, 60, 42, 55, 38, 22, 12]}
        color="#6366f1"
      />
      <ChartSeries
        name="Stock Mínimo"
        data={[20, 30, 20, 15, 15, 10, 10, 25, 20, 25, 20, 15, 8]}
        color="#ef4444"
      />
    </Chart>

    {/* Distribución por categoría — donut */}
    <Chart
      type="donut"
      title="Distribución Stock por Categoría"
      showLegend={true}
      width={500}
      height={320}
    >
      <ChartSeries name="Analgésicos"   data={[258]} color="#6366f1" />
      <ChartSeries name="Antibióticos"  data={[55]}  color="#f59e0b" />
      <ChartSeries name="Cardiovascular" data={[157]} color="#06b6d4" />
      <ChartSeries name="Diabetes"      data={[72]}  color="#10b981" />
    </Chart>
  </Sheet>
))
