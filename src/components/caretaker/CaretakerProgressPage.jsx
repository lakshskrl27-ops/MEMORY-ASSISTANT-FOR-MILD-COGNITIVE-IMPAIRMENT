import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrendingUp, Award, Pill, Clock, Activity, CheckCircle2 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const CaretakerProgressPage = () => {
  const { reminders, medications, exerciseHistory, patient } = useApp();

  // Chart 1: Weekly Medication & Reminder Adherence Trend
  const lineData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4 (Current)'],
    datasets: [
      {
        label: 'Medication Adherence (%)',
        data: [75, 85, 90, 100],
        borderColor: '#0d9488',
        backgroundColor: 'rgba(13, 148, 136, 0.2)',
        tension: 0.3,
        borderWidth: 3
      },
      {
        label: 'Reminder Completion (%)',
        data: [70, 80, 85, 95],
        borderColor: '#0284c7',
        backgroundColor: 'rgba(2, 132, 199, 0.2)',
        tension: 0.3,
        borderWidth: 3
      }
    ]
  };

  // Chart 2: Exercise Performance Scores over sessions
  const barData = {
    labels: exerciseHistory.map((item, i) => `${item.exercise} (${item.date})`),
    datasets: [
      {
        label: 'Cognitive Score (out of 100)',
        data: exerciseHistory.map(item => item.score),
        backgroundColor: ['#0284c7', '#0d9488', '#16a34a', '#ea580c'],
        borderRadius: 8
      }
    ]
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <TrendingUp size={36} style={{ color: '#0284c7' }} /> Patient Progress & Clinical Analytics
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1rem' }}>
          Weekly and monthly cognitive engagement, medication adherence, and exercise trends for {patient.name}.
        </p>
      </div>

      <div className="grid-2" style={{ marginBottom: '32px' }}>
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '16px' }}>
            <Pill style={{ color: '#0d9488' }} /> Adherence Trend (Weekly)
          </h2>
          <Line data={lineData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
        </div>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '16px' }}>
            <Award style={{ color: '#0284c7' }} /> Memory Exercise Performance
          </h2>
          <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
      </div>

      {/* Activity History Audit Log */}
      <div className="card">
        <h2 className="card-title" style={{ marginBottom: '16px' }}>
          <Activity style={{ color: '#0284c7' }} /> Clinical Activity History Log
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ color: '#16a34a' }}>Medication Confirmed Taken:</strong> Donepezil 10mg taken at 08:10 AM.
            </div>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Today, 08:10 AM</span>
          </div>

          <div style={{ padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ color: '#0284c7' }}>Reminder Completed:</strong> Morning Walk in Garden.
            </div>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Today, 08:15 AM</span>
          </div>

          <div style={{ padding: '14px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ color: '#0d9488' }}>Memory Game Completed:</strong> Picture Matching scored 90/100.
            </div>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Yesterday</span>
          </div>
        </div>
      </div>
    </div>
  );
};
