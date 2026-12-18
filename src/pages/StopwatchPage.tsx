import { useEffect, useState } from 'react';

function StopwatchPage() {
    // 経過時間をミリ秒で管理する
    const [elapsedMilliseconds, setElapsedMilliseconds] = useState(0);

    // ストップウォッチが動いているか管理する
    const [isRunning, setIsRunning] = useState(false);

    //ラップ時間を管理する
    const [laps, setLaps] = useState<number[]>([]);

    // ストップウォッチが動いているか管理する
    useEffect(() => {
        if (!isRunning) {
            return;
        }

        const timerId = setInterval(() => {
            setElapsedMilliseconds((current) => current + 10);
        }, 10);

        //繰り返し処理を止めるために、クリーンアップ関数を返す
        return () => { 
            clearInterval(timerId);
        };
    }, [isRunning]);

    //ラップ時間を記録する処理
    const recordLap = () => {
        setLaps((currentLaps) => [
            ...currentLaps, elapsedMilliseconds]);
    };

    //リセット処理
    const resetStopwatch = () => {
        setElapsedMilliseconds(0);
        setIsRunning(false);
        setLaps([]);
    }

    //経過時間をミリ秒単位で計算
    const hours = Math.floor(elapsedMilliseconds / 3600000);
    const minutes = Math.floor((elapsedMilliseconds % 3600000) / 60000);
    const seconds = Math.floor((elapsedMilliseconds % 60000) / 1000);
    const milliseconds = elapsedMilliseconds % 1000;

    //表示する数字を２桁、３桁に整える
    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    const formattedMilliseconds = String(milliseconds).padStart(3, '0');

    return (
        <main>
            <h2>Stopwatch</h2>

            <div className="stopwatch-display">
                {formattedHours}:{formattedMinutes}:{formattedSeconds}.{formattedMilliseconds}
            </div>

            <div className="button-area">
                <button 
                disabled={isRunning} 
                onClick={() => setIsRunning(true)}>
                    {elapsedMilliseconds === 0 ? "スタート" : "再開"}
                </button>

                <button disabled={!isRunning} 
                    onClick={() => setIsRunning(false)}>
                        ストップ
                </button>

                <button
                    disabled={!isRunning}
                    onClick={recordLap}>
                        ラップ
                </button>

                <button
                disabled={elapsedMilliseconds === 0 && !isRunning}
                    onClick={resetStopwatch}>
                        リセット
                </button>
            </div>

            <div className="lap-list">
                <h3>ラップタイム</h3>
                    {laps.map((lap, index) => {
                        const lapHours = Math.floor(lap / 3600000);
                        const lapMinutes = Math.floor((lap % 3600000) / 60000);
                        const lapSeconds = Math.floor((lap % 60000) / 1000);
                        const lapMilliseconds = lap % 1000;
                        return (
                            <div key={index}>
                                <span>Lap {index + 1}: </span>
                                <span>
                                    {String(lapHours).padStart(2, '0')}:
                                    {String(lapMinutes).padStart(2, '0')}:
                                    {String(lapSeconds).padStart(2, '0')}.
                                    {String(lapMilliseconds).padStart(3, '0')}
                                </span>
                            </div>
                        );
                    })}
            </div>
        </main>
    );
}

export default StopwatchPage;