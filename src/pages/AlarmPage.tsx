//アラームを管理するページ

import { useState } from "react";

type Alarm = {
    id: number;
    hour: number;
    minute: number;
    enabled: boolean;
}

function AlarmPage() {
    const [hour, setHour] = useState("");
    const [minute, setMinute] = useState("");

    const [alarms, setAlarms] = useState<Alarm[]>([]);

    const [errorMessage, setErrorMessage] = useState("");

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

    const addAlarm = () => {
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

                            if (!/^\d*$/.test(value)) {
                                return;
                            }

                            if (value !== "" && Number(value) > 23) {
                                return;
                            }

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

                            if (!/^\d*$/.test(value)) {
                                return;
                            }

                            if (value !== "" && Number(value) > 59) {
                                return;
                            }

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
                <button
                    onClick={addAlarm}
                >
                    登録
                </button>
            </div>

            <div className="alarm-list">
                {alarms.map((alarm) => (
                    <div key={alarm.id}>
                        <span>
                            {String(alarm.hour).padStart(2, "0")}
                            :
                            {String(alarm.minute).padStart(2, "0")}
                        </span>

                        <span>
                            {alarm.enabled ? "ON" : "OFF"}
                        </span>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default AlarmPage;
