import { defineSheet, Sheet, Column, Header, Row, Cell, Section, Chart, ChartSeries } from 'nextsheet'

/**
 * KPIs mensuales y gráficos (ingresos, COGS, utilidad, mix por rubro, consumo por medicamento).
 */
export default defineSheet('Reportes', () => (
  <Sheet>
    <Header
      title="Reportes farmacia"
      subtitle="Ingresos vs costo de ventas, utilidad bruta y participación de consumo por medicamento (datos alineados a la hoja Ventas)."
    />

    <Column name="mes"           type="string"   primary />
    <Column name="ingresos"      type="currency" currency="ARS" />
    <Column name="costo_ventas" type="currency" currency="ARS" />
    <Column name="utilidad"      type="currency" currency="ARS" />

    <Section title="Resumen mensual (ARS)">
      <Row><Cell>Enero 2026</Cell><Cell>15300</Cell><Cell>6250</Cell><Cell>9050</Cell></Row>
      <Row><Cell>Febrero 2026</Cell><Cell>11600</Cell><Cell>6600</Cell><Cell>5000</Cell></Row>
    </Section>

    <Chart
      type="bar"
      title="Ingresos vs costo de ventas por mes"
      xAxis="mes"
      showLegend={true}
      width={720}
      height={300}
    >
      <ChartSeries name="Ingresos"      data={[15300, 11600]} color="#22c55e" />
      <ChartSeries name="Costo ventas" data={[6250, 6600]}  color="#ef4444" />
    </Chart>

    <Chart
      type="line"
      title="Utilidad bruta mensual"
      xAxis="mes"
      showLegend={false}
      width={720}
      height={260}
    >
      <ChartSeries name="Utilidad" data={[9050, 5000]} color="#6366f1" />
    </Chart>

    <Chart
      type="donut"
      title="Consumo por medicamento (unidades vendidas)"
      showLegend={true}
      width={460}
      height={320}
    >
      <ChartSeries name="Ibuprofeno 400mg"     data={[3]}  color="#f97316" />
      <ChartSeries name="Paracetamol 500mg"   data={[1]}  color="#a855f7" />
      <ChartSeries name="Amoxicilina 500mg"   data={[1]}  color="#22c55e" />
      <ChartSeries name="Metformina 850mg"    data={[2]}  color="#0ea5e9" />
      <ChartSeries name="Enalapril 10mg"      data={[1]}  color="#3b82f6" />
    </Chart>

    <Chart
      type="donut"
      title="Mix de ingresos por rubro (aprox., demo)"
      showLegend={true}
      width={420}
      height={300}
    >
      <ChartSeries name="Analgésicos"      data={[7800]}  color="#f97316" />
      <ChartSeries name="Antibióticos"     data={[5600]}  color="#a855f7" />
      <ChartSeries name="Metabólicos"      data={[7400]}  color="#22c55e" />
      <ChartSeries name="Cardiovascular"   data={[1900]}  color="#3b82f6" />
    </Chart>
  </Sheet>
))
