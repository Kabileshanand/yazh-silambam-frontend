import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Upload, ArrowLeft } from 'lucide-react';
import ExpandableGallery from '../components/ExpandableGallery';
import { eventsAPI } from '../api';
import { MagicText } from '../components/ui/MagicText';
import NeuralNoise from '../components/NeuralNoise';

const Events = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = location.state?.role === 'admin';

  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', subtitle: '' });
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    if (!file) return alert('Please select an image file');
    setIsSubmitting(true);
    try {
      const uploadRes = await eventsAPI.uploadImage(file);
      if (!uploadRes.data.success) {
        throw new Error(uploadRes.data.error || 'Upload failed');
      }

      const eventData = {
        title: newEvent.title,
        subtitle: newEvent.subtitle,
        imageUrl: uploadRes.data.imageUrl
      };
      const createRes = await eventsAPI.create(eventData);

      if (createRes.data.success) {
        alert('Event added successfully!');
        setShowAddForm(false);
        setNewEvent({ title: '', subtitle: '' });
        setFile(null);
        setRefreshKey(prev => prev + 1);
      } else {
        throw new Error(createRes.data.error || 'Database save failed');
      }
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="relative min-h-screen bg-black text-white overflow-x-hidden pb-24"
      style={{ position: 'relative', background: 'transparent' }}
    >
      {/* Background canvas */}
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.65} speed={0.0005} />

      {/* Dark overlay for rich contrast */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-[1px] pointer-events-none z-0" />

      {/* Admin Panel Toolbar if applicable */}
      {isAdmin && (
        <div className="fixed top-0 left-0 w-full bg-neutral-900/90 backdrop-blur-md border-b border-white/10 z-[100] p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white p-2 cursor-pointer">
              <ArrowLeft />
            </button>
            <h2 className="text-xl font-bold text-accent-gold hidden md:block">Admin Panel: Manage Events</h2>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-accent-gold hover:bg-accent-gold-dark text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 cursor-pointer transition-colors"
          >
            {showAddForm ? 'Cancel' : <><Upload size={18} /> Add Event Image</>}
          </button>
        </div>
      )}

      {showAddForm && isAdmin && (
        <div className="pt-24 pb-8 px-4 max-w-2xl mx-auto z-40 relative">
          <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Upload New Event Photo</h3>
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Event Title</label>
                <input required type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-gold" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} placeholder="e.g., SNS Academy Performance" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Subtitle / Description</label>
                <input required type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-gold" value={newEvent.subtitle} onChange={e => setNewEvent({ ...newEvent, subtitle: e.target.value })} placeholder="e.g., Traditional salutations showcase" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Event Image</label>
                <input required type="file" accept="image/*" onChange={handleFileChange} className="w-full text-white file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-accent-gold/15 file:text-accent-gold hover:file:bg-accent-gold/25 cursor-pointer" />
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-accent-gold hover:bg-accent-gold-dark text-white font-bold py-3.5 rounded-xl mt-4 shadow-lg disabled:opacity-50 transition-all cursor-pointer">
                {isSubmitting ? 'Uploading to Supabase...' : 'Save Event to Gallery'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── Section 1: Full-screen hero ── */}
      <section className="events-hero">
        <div className="events-hero-bg" />
        <div className="events-hero-overlay" />
        <div className="events-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="events-hero-title">
              <span className="events-hero-title-top">MAJOR</span>
              <span className="events-hero-title-bottom">EVENTS</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── Section 2: Narrative Scroll Text ── */}
      <section className="pt-20 md:pt-28 pb-6 md:pb-8 px-6 relative z-10">
        <div className="max-w-6xl mx-auto px-2 sm:px-4 text-center">
          <MagicText
            text="At Yazh Silambam Academy, we don't just train students. We bring the ancient Tamil martial art of Silambam alive on stage, in temples, and within prestigious school campuses. Over the years, our students have proudly represented our academy at major venues, captivating audiences with powerful performances that blend tradition, discipline, and excellence."
            className="text-white/90 text-base md:text-lg lg:text-xl font-light leading-relaxed mb-8"
          />
          <motion.p
            className="text-white/60 text-base sm:text-lg italic mt-4 font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Explore our cherished performance showcases below:
          </motion.p>
        </div>
      </section>

      {/* ── Section 3: Interactive Events Showcase ── */}
      <section className="relative z-10 pt-0 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent-gold/15 border border-accent-gold/30 text-accent-gold text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
              Performances &amp; Tournaments
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Interactive <span className="text-accent-gold">Showcase</span>
            </h2>

            <div className="w-16 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full mx-auto my-4" />

            <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto font-light">
              Explore key event categories and tournament highlights. Switch between the Featured Stage view or the Bento Grid layout.
            </p>
          </motion.div>

          <ExpandableGallery key={refreshKey} />
        </div>
      </section>

    </div>
  );
};

export default Events;
