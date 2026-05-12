import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function App() {

  const barData = {
    labels: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla'],
    datasets: [
      {
        label: 'Accidentes',
        data: [120, 90, 70, 50],
        backgroundColor: [
          '#36A2EB',
          '#FF6384',
          '#FFCE56',
          '#4BC0C0',
        ],
      },
    ],
  };

  const pieData = {
    labels: ['Carro', 'Moto', 'Bus', 'Bicicleta'],
    datasets: [
      {
        data: [40, 35, 15, 10],
        backgroundColor: [
          '#36A2EB',
          '#FF6384',
          '#FFCE56',
          '#4BC0C0',
        ],
      },
    ],
  };

  return (
    <div
      style={{
        backgroundColor: '#1e1e1e',
        minHeight: '100vh',
        color: 'white',
        padding: '30px',
        fontFamily: 'Arial',
      }}
    >
      <h1 style={{ textAlign: 'center' }}>
        Dashboard de Accidentes
      </h1>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          marginTop: '30px',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#2c2c2c',
            padding: '20px',
            borderRadius: '10px',
            width: '220px',
            textAlign: 'center',
          }}
        >
          <h2>Total Accidentes</h2>
          <h1>330</h1>
        </div>

        <div
          style={{
            backgroundColor: '#2c2c2c',
            padding: '20px',
            borderRadius: '10px',
            width: '220px',
            textAlign: 'center',
          }}
        >
          <h2>Ciudades</h2>
          <h1>4</h1>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '30px',
          justifyContent: 'center',
          marginTop: '40px',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '10px',
            width: '600px',
          }}
        >
          <Bar data={barData} />
        </div>

        <div
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '10px',
            width: '400px',
          }}
        >
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}

export default App;