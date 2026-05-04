import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';

export const ClassContext = createContext();

export const ClassProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [classes, setClasses] = useState([]);
  const [activeClass, setActiveClass] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchClasses = async () => {
    try {
      const res = await api.get('/classes');
      if (res.data.success) {
        setClasses(res.data.data);
        // Default active class to first one if none selected
        if (res.data.data.length > 0 && !activeClass) {
          setActiveClass(res.data.data[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch classes', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchClasses();
    } else {
      setClasses([]);
      setActiveClass(null);
    }
  }, [user]);

  const createClass = async (name) => {
    const res = await api.post('/classes', { name });
    if (res.data.success) {
      setClasses([...classes, res.data.data]);
      setActiveClass(res.data.data);
      return res.data.data;
    }
  };

  const joinClass = async (code) => {
    const res = await api.post('/classes/join', { code });
    if (res.data.success) {
      setClasses([...classes, res.data.data]);
      setActiveClass(res.data.data);
      return res.data.data;
    }
  };

  return (
    <ClassContext.Provider value={{ classes, activeClass, setActiveClass, createClass, joinClass, loading, fetchClasses }}>
      {children}
    </ClassContext.Provider>
  );
};
