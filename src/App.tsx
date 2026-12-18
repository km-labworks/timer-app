import { useState } from "react";

import Header from "./components/Header.tsx";
import TabMenu from "./components/TabMenu.tsx";
import TimerPage from "./pages/TimerPage.tsx";
import AlarmPage from "./pages/AlarmPage.tsx";
import StopwatchPage from "./pages/StopwatchPage.tsx";

function App() {
    // 現在表示しているページの状態を管理するためのuseStateフックを使用
    //「今どの画面を表示しているのか？」
    const [currentPage, setCurrentPage] = useState("timer");

    return (
        <>
            <Header />
            
            <TabMenu
                currentPage = {currentPage}
                onChange = {setCurrentPage}
            />
            <div hidden={currentPage !== "timer"}>
                <TimerPage />
            </div>

            <div hidden={currentPage !== "alarm"}>
                <AlarmPage />
            </div>
            
            <div hidden={currentPage !== "stopwatch"}>
                <StopwatchPage />
            </div>
        </>     
    );
}

export default App;