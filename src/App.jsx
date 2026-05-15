import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

function App() {
  // 1. State quản lý dữ liệu
  const [info, setInfo] = useState({ 
    height: '175', weight: '70', age: '25', gender: 'Nam', 
    freq: '4-5 lần/tuần', target: 'Tăng cơ giảm mỡ' 
  });
  const [result, setResult] = useState({
    bmi: '22.9',
    data: [
      { name: 'Mỡ', value: 16 }, { name: 'Nước', value: 60 },
      { name: 'Protein', value: 17 }, { name: 'Xương', value: 5 },
      { name: 'Cơ & Khác', value: 2 }
    ]
  });

  // 2. State quản lý Lịch tập (Phần bạn yêu cầu)
  const [selectedDays, setSelectedDays] = useState([]);
  const daysOfWeek = [
    { label: 'T2', v: 2 }, { label: 'T3', v: 3 }, { label: 'T4', v: 4 },
    { label: 'T5', v: 5 }, { label: 'T6', v: 6 }, { label: 'T7', v: 7 }, { label: 'CN', v: 8 }
  ];

  const toggleDay = (day) => {
    setSelectedDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };

  const getWorkoutPlan = () => {
    const plans = ["Ngực - Vai - Tay sau", "Lưng - Xô - Tay trước", "Chân - Mông - Bụng"];
    return selectedDays.sort().map((d, i) => ({
      day: d === 8 ? "Chủ Nhật" : `Thứ ${d}`,
      plan: plans[i % plans.length]
    }));
  };

  const handleCalculate = () => {
    const h = parseFloat(info.height) / 100;
    const w = parseFloat(info.weight);
    if (!h || !w) return alert("Nhập đủ số liệu đã Khang ơi!");
    const bmi = (w / (h * h)).toFixed(1);
    setResult({...result, bmi});
  };

  const COLORS = ['#FF8A65', '#4FC3F7', '#FFF176', '#BDBDBD', '#81C784'];

  return (
    <div className="page-wrapper">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">🌿 BodyTracker Pro</div>
        <div className="menu">
          <a href="#home">TRANG CHỦ</a>
          <a href="#guide">HƯỚNG DẪN</a>
          <a href="#blog">BLOG SỨC KHỎE</a>
          <button className="btn-login">ĐĂNG NHẬP</button>
          <button className="btn-signup">ĐĂNG KÝ</button>
        </div>
      </nav>

      <div className="main-content">
        <div className="app-card">
          <h1 className="main-title">Phân Tích Cơ Thể Pro</h1>
          
          <div className="grid-layout">
            {/* CỘT TRÁI: INPUT */}
            <div className="input-section">
              <div className="input-row">
                <div className="field">
                  <label>Chiều cao (cm)</label>
                  <input type="number" value={info.height} onChange={e => setInfo({...info, height: e.target.value})} />
                </div>
                <div className="field">
                  <label>Cân nặng (kg) 💧</label>
                  <input type="number" value={info.weight} onChange={e => setInfo({...info, weight: e.target.value})} />
                </div>
              </div>

              <div className="input-row">
                <div className="field">
                  <label>Tuổi</label>
                  <input type="number" value={info.age} onChange={e => setInfo({...info, age: e.target.value})} />
                </div>
                <div className="field">
                  <label>Giới tính 💪</label>
                  <input type="text" value={info.gender} onChange={e => setInfo({...info, gender: e.target.value})} />
                </div>
              </div>

              <div className="input-row">
                <div className="field">
                  <label>Tần suất tập luyện 🏋️</label>
                  <input type="text" value={info.freq} onChange={e => setInfo({...info, freq: e.target.value})} />
                </div>
                <div className="field">
                  <label>Mục tiêu 🥗</label>
                  <input type="text" value={info.target} onChange={e => setInfo({...info, target: e.target.value})} />
                </div>
              </div>

              <button className="btn-analyze" onClick={handleCalculate}>PHÂN TÍCH NGAY</button>
              
              {/* PHẦN HƯỚNG DẪN LỊCH TẬP (MỚI THÊM) */}
              <div className="schedule-box" id="guide">
                <h4 style={{margin: '0 0 10px 0', color: '#008a45'}}>📅 Lên lịch tập của bạn</h4>
                <div className="days-list">
                  {daysOfWeek.map(d => (
                    <span key={d.v} className={`day-tag ${selectedDays.includes(d.v) ? 'active' : ''}`} onClick={() => toggleDay(d.v)}>
                      {d.label}
                    </span>
                  ))}
                </div>
                {selectedDays.length > 0 && (
                  <div className="plan-list">
                    {getWorkoutPlan().map((p, i) => (
                      <div key={i} className="plan-item"><b>{p.day}:</b> {p.plan}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* CỘT PHẢI: CHART */}
            <div className="chart-section">
              <h3 style={{fontSize: '16px', color: '#333'}}>Biểu đồ thành phần cơ thể (%)</h3>
              <div style={{ width: '100%', height: 220 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={result.data} innerRadius={60} outerRadius={85} dataKey="value" stroke="none">
                      {result.data.map((entry, index) => <Cell key={index} fill={COLORS[index]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="legend-grid">
                {result.data.map((entry, i) => (
                  <div key={i} className="legend-item">
                    <span className="dot" style={{background: COLORS[i]}}></span>
                    {entry.name} ({entry.value}%)
                  </div>
                ))}
              </div>
              <div className="bmi-res">BMI: {result.bmi}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;