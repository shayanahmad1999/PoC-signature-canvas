import React, { useEffect, useState } from "react";

interface TimeAgoProps {
    createdAt: string; // ISO date string from Laravel
}

const TimeAgo: React.FC<TimeAgoProps> = ({ createdAt }) => {
    const [elapsed, setElapsed] = useState("");

    useEffect(() => {
        const startTime = new Date(createdAt);

        const updateElapsed = () => {
            const diff = Math.floor((new Date().getTime() - startTime.getTime()) / 1000); // seconds
            if (diff < 60) {
                setElapsed(`${diff} sec${diff !== 1 ? "s" : ""}`);
            } else if (diff < 3600) {
                const mins = Math.floor(diff / 60);
                const secs = diff % 60;
                setElapsed(`${mins} min${mins !== 1 ? "s" : ""} `);
            } else {
                const hrs = Math.floor(diff / 3600);
                const mins = Math.floor((diff % 3600) / 60);
                setElapsed(`${hrs} hr${hrs !== 1 ? "s" : ""} `);
            }
        };

        updateElapsed(); // first run
        const interval = setInterval(updateElapsed, 1000);

        return () => clearInterval(interval);
    }, [createdAt]);

    return <>{elapsed}</>;
};

export default TimeAgo;
