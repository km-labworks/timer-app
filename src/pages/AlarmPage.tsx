//アラームを管理するページ

import { useEffect, useState } from "react";

// アラームのデータ型
type Alarm = {
    id: number;
    hour: number;
    minute: number;
    enabled: boolean;
};

    function AlarmPage() {
        const [hour, setHour] = useState("");
        const [minute, setMinute] = useState("");

        const [alarms, setAlarms] = useState<Alarm[]>(() => {
        const savedAlarms = localStorage.getItem("alarms");

        if (savedAlarms === null) {
            return [];
        }

        try {
            return JSON.parse(savedAlarms) as Alarm[];
        } catch {
            return [];
        }
    });

        const [errorMessage, setErrorMessage] = useState("");

         // アラームが変更されたら保存する
        useEffect(() => {
            localStorage.setItem("alarms", JSON.stringify(alarms));
        }, [alarms]);

    // 入力チェック
        const validateInput = () => {
            if (hour === "" || minute === "") {
                setErrorMessage("時と分を入力してください。");
                return false;
            }

        const hourValue = Number(hour);
        const minuteValue = Number(minute);

        if (hourValue < 0 || hourValue > 23) {
            setErrorMessage("時は0～23の範囲で入力してください。");
            return false;
        }

        if (minuteValue < 0 || minuteValue > 59) {
            setErrorMessage("分は0～59の範囲で入力してください。");
            return false;
        }

        setErrorMessage("");
        return true;
    };

    // アラームを登録する
    const addAlarm = () => {
        if (alarms.length >= 5) {
            setErrorMessage("アラームは最大5件まで登録できます。");
            return;
        }

        if (!validateInput()) {
            return;
        }

        const newAlarm: Alarm = {
            id: Date.now(),
            hour: Number(hour),
            minute: Number(minute),
            enabled: true
        };

        setAlarms((currentAlarms) => [
            ...currentAlarms,
            newAlarm,
        ]);

        setHour("");
        setMinute("");
    };

    // アラームのON・OFFを切り替える
    const toggleAlarm = (id: number) => {
        setAlarms((currentAlarms) =>
            currentAlarms.map((alarm) =>
                alarm.id === id
                    ? { ...alarm, enabled: !alarm.enabled }
                    : alarm
            )
        );
    };

    const deleteAlarm = (id: number) => {
        setAlarms((currentAlarms) =>
            currentAlarms.filter((alarm) => alarm.id !== id)
        );
    }
    return (
        <main>
            <h2>Alarm</h2>

            <div className="alarm-input">
                <div>
                    <input
                        type="text"
                        maxLength={2}
                        inputMode="numeric"
                        value={hour}
                        onChange={(event) => {
                            const value = event.target.value;
                            if (!/^\d*$/.test(value)) return;
                            if (value !== "" && Number(value) > 23) return;
                            setHour(value);
                        }}
                    />
                    <label>時</label>
                </div>

                <span>:</span>

                <div>
                    <input
                        type="text"
                        maxLength={2}
                        inputMode="numeric"
                        value={minute}
                        onChange={(event) => {
                            const value = event.target.value;
                            if (!/^\d*$/.test(value)) return;
                            if (value !== "" && Number(value) > 59) return;
                            setMinute(value);
                        }}
                    />
                    <label>分</label>
                </div>
            </div>

            {errorMessage && (
                <p className="error-message">
                    {errorMessage}
                </p>
            )}

            <div className="button-area">
                <button onClick={addAlarm}>
                    登録
                </button>
            </div>

            <div className="alarm-list">
                {alarms.map((alarm) => (
                    <div key={alarm.id}>
                        <span>
                            {String(alarm.hour).padStart(2, "0")}:
                            {String(alarm.minute).padStart(2, "0")}
                        </span>

                        <button onClick={() => toggleAlarm(alarm.id)}>
                            {alarm.enabled ? "ON" : "OFF"}
                        </button>

                        <button onClick={() => deleteAlarm(alarm.id)}>
                            削除
                        </button>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default AlarmPage;
