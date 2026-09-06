import { useState } from "react";

function AlarmPage() {
    const [hour, setHour] = useState("");
    const [minute, setMinute] = useState("");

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
                    onClick={() => {
                        if (!validateInput()) {
                            return;
                        }

                        console.log("入力OK");
                    }}
                >
                    登録
                </button>
            </div>
        </main>
    );
}

export default AlarmPage;