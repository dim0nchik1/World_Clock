import React, { useState, useEffect} from 'react';
import moment from 'moment';


function WorldClock() {
    const [clocks, setClocks] = useState([]);
    const [name, setName] = useState('');
    const [offset, setOffset] = useState(0);

    // Добавление нового часа
    const addClock = () => {
        const id = Date.now();
        setClocks(prev => [
            ...prev,
            { id, name, offset, time: '', timerId: null },
        ]);
    };

    // Удаление часа
    const removeClock = (id) => {
        setClocks(prev => {
            const clockToRemove = prev.find(c => c.id === id);
            if (clockToRemove && clockToRemove.timerId) {
                clearInterval(clockToRemove.timerId);
            }
            return prev.filter(c => c.id !== id);
        });
    };

    // Обновление времени для всех часов
    useEffect(() => {
        // Обновляем время каждую секунду
        const intervalId = setInterval(() => {
            setClocks(prev => prev.map(clock => {
                const nowUtc = moment.utc();
                const localTime = nowUtc.utcOffset(clock.offset * 60);
                return {
                    ...clock,
                    time: localTime.format('HH:mm:ss'),
                };
            }));
        }, 1000);

        // Очистка интервала при размонтировании или обновлении
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div>
            <h1>Мировые часы</h1>
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Название"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <select
                    value={offset}
                    onChange={(e) => setOffset(parseInt(e.target.value, 10))}
                >
                    <option value={-12}>UTC-12</option>
                    <option value={-11}>UTC-11</option>
                    <option value={-10}>UTC-10</option>
                    <option value={-9}>UTC-9</option>
                    <option value={-8}>UTC-8</option>
                    <option value={-7}>UTC-7</option>
                    <option value={-6}>UTC-6</option>
                    <option value={-5}>UTC-5</option>
                    <option value={-4}>UTC-4</option>
                    <option value={-3}>UTC-3</option>
                    <option value={-2}>UTC-2</option>
                    <option value={-1}>UTC-1</option>
                    <option value={0}>UTC+0 (Лондон)</option>
                    <option value={1}>UTC+1</option>
                    <option value={2}>UTC+2</option>
                    <option value={3}>UTC+3 (Москва)</option>
                    <option value={4}>UTC+4</option>
                    <option value={5}>UTC+5</option>
                    <option value={6}>UTC+6</option>
                    <option value={7}>UTC+7</option>
                    <option value={8}>UTC+8</option>
                    <option value={9}>UTC+9 (Токио)</option>
                    <option value={10}>UTC+10</option>
                    <option value={11}>UTC+11</option>
                    <option value={12}>UTC+12</option>
                </select>
                <button
                    onClick={() => {
                        if (name.trim() !== '') {
                            addClock();
                            setName('');
                        }
                    }}
                >
                    Добавить
                </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {clocks.map((clock) => (
                    <div
                        key={clock.id}
                        style={{
                            border: '1px solid #ccc',
                            borderRadius: '5px',
                            padding: '10px',
                            margin: '5px',
                            width: '150px',
                            position: 'relative',
                            backgroundColor: '#f0f0f0',
                        }}
                    >
                        <button
                            style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '16px',
                                lineHeight: '1',
                            }}
                            onClick={() => removeClock(clock.id)}
                        >
                            &times;
                        </button>
                        <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                            {clock.name}
                        </div>
                        <div style={{ fontSize: '1.2em' }}>{clock.time}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default WorldClock;