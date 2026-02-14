import {useEffect, useState} from "react";
import api from "../services/api.ts";

interface HabitData {
  id: string;
  title: string;
  description?: string;
  type?: boolean;
  target?: number;
  periodicity: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'WEEKDAYS' | 'CUSTOM';
}

function Habits() {

  const [habits, setHabits] = useState<HabitData[]>([]);
  const [load, setLoad] = useState(true);
  useEffect(() => {
    let ignore = false; // флаг для отмены устаревших запросов

    async function fetchHabits() {
      setLoad(true);
      const response = await api.get('/habit')

      if (!ignore) {
        setHabits(response.data);
        setLoad(false);
      }
    }

    fetchHabits();

    return () => {
      ignore = true;
    }
  }, [])

  function Habit({habitData}: {habitData: HabitData}) {
    async function addTarget(id: string) {
      await api.patch(`/habit/addTarget?id=${id}`)
      const response = await api.get('/habit')
      setHabits(response.data);
    }

    return (
      <div>
        <h3>{habitData.title}</h3>
        <p>{habitData.description}</p>
        <p>Выполнено: {habitData.target}</p>
        <button className="btn btn-primary" onClick={() => {addTarget(habitData.id)}}>Выполнено!</button>
      </div>
    );
  }

  if (load) {
    return (<div>Загрузка...</div>)
  }



  return (
    <>
      <div>
        {habits.map((habit) => (
          <Habit key={habit.id} habitData={habit} />
        ))}
      </div>
    <pre>
      {JSON.stringify(habits, null, 2)}
    </pre>
    </>
  )

}

function HomePage() {

  return (

      <section>
        <h1>Прогресс дня</h1>
        <Habits />
      </section>
  )
}

export default HomePage