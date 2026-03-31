import { useState, useEffect } from "react";
import { api } from "../services/api";
import toast from "react-hot-toast";

export function useScores() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchScores = async () => {
    setLoading(true);
    const data = await api.get("/api/scores");
    setScores(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    fetchScores();
  }, []);

  const addScore = async (score, played_date) => {
    const data = await api.post("/api/scores", {
      score: Number(score),
      played_date,
    });
    if (data.error) {
      toast.error(data.error);
      return false;
    }
    toast.success("Score added!");
    await fetchScores();
    return true;
  };

  const updateScore = async (id, score, played_date) => {
    const data = await api.put(`/api/scores/${id}`, {
      score: Number(score),
      played_date,
    });
    if (data.error) {
      toast.error(data.error);
      return false;
    }
    toast.success("Score updated!");
    await fetchScores();
    return true;
  };

  const deleteScore = async (id) => {
    const data = await api.delete(`/api/scores/${id}`);
    if (data.error) {
      toast.error(data.error);
      return false;
    }
    toast.success("Score deleted!");
    await fetchScores();
    return true;
  };

  return { scores, loading, addScore, updateScore, deleteScore };
}
