import { useState, useEffect } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;

    // Состояние для хранения названия источника и последнего сообщения
    // Начальное значение -1, как сказано в задании
    const [info, setInfo] = useState({ name: '', message: -1 });

    useEffect(() => {
        // 1. Сбрасываем состояние при смене источника (сообщений еще не было)
        setInfo({ name: sourceId, message: -1 });

        // 2. Колбэк, который будет получать новые сообщения
        const handleMessage = (message: number) => {
            setInfo((prev) => ({ ...prev, message }));
        };

        // 3. Подписываемся на новый источник
        subscribe(sourceId, handleMessage);

        // 4. Функция очистки: отписываемся при размонтировании или смене sourceId
        return () => {
            unsubscribe(sourceId, handleMessage);
        };
    }, [sourceId]); // Эффект перезапускается при смене sourceId

    return (
        <div>
            {info.name}: {info.message}
        </div>
    );
}
