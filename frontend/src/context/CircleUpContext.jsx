
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

const CircleUpContext = createContext();

export function CircleUpProvider({ children }) {

    // Load saved data when the application starts
    const [groups, setGroups] = useState(() => {
        const savedGroups = localStorage.getItem("groups");
        return savedGroups ? JSON.parse(savedGroups) : [];
    });

    const [friends, setFriends] = useState(() => {
        const savedFriends = localStorage.getItem("friends");
        return savedFriends ? JSON.parse(savedFriends) : [];
    });

    const [events, setEvents] = useState(() => {
        const savedEvents = localStorage.getItem("events");
        return savedEvents ? JSON.parse(savedEvents) : [];
    });

    const [expenses, setExpenses] = useState(() => {
        const savedExpenses = localStorage.getItem("expenses");
        return savedExpenses ? JSON.parse(savedExpenses) : [];
    });

    // Save groups whenever groups change
    useEffect(() => {
        localStorage.setItem("groups", JSON.stringify(groups));
    }, [groups]);

    // Save friends whenever friends change
    useEffect(() => {
        localStorage.setItem("friends", JSON.stringify(friends));
    }, [friends]);

    // Save events whenever events change
    useEffect(() => {
        localStorage.setItem("events", JSON.stringify(events));
    }, [events]);

    // Save expenses whenever expenses change
    useEffect(() => {
        localStorage.setItem("expenses", JSON.stringify(expenses));
    }, [expenses]);

    return (
        <CircleUpContext.Provider
            value={{
                groups,
                setGroups,
                friends,
                setFriends,
                events,
                setEvents,
                expenses,
                setExpenses
            }}
        >
            {children}
        </CircleUpContext.Provider>
    );
}

export function useCircleUp() {
    return useContext(CircleUpContext);
}


