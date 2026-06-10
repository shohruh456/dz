import React, { useState } from 'react';

const initialFormState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'user',
  agreeToTerms: false
};

export default function Exercises() {
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState(initialFormState);
  const [error, setError] = useState('');

  const items = ['Яблоко', 'Банан', 'Апельсин', 'Груша', 'Виноград', 'Ананас'];

  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают!');
      return;
    }
    setError('');
    console.log(formData);
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setError('');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>1. Живой поиск</h3>
        <input
          type="text"
          placeholder="Поиск фруктов..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', width: '220px', marginBottom: '10px' }}
        />
        <ul>
          {filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>2, 3, 4. Форма</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '300px' }}>
          <input
            type="text"
            name="name"
            placeholder="Имя"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="password"
            name="password"
            placeholder="Пароль"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Подтвердите пароль"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            style={{ padding: '8px' }}
          />

          <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Роль:
            <select name="role" value={formData.role} onChange={handleChange} style={{ padding: '6px', width: '150px' }}>
              <option value="user">Пользователь</option>
              <option value="admin">Администратор</option>
            </select>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              required
            />
            Согласен с условиями
          </label>

          {error && <p style={{ color: 'red', margin: 0, fontSize: '14px' }}>{error}</p>}

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="submit" style={{ flex: 1, padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Отправить
            </button>
            <button type="button" onClick={handleReset} style={{ flex: 1, padding: '10px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Сбросить
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}