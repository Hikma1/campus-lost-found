import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Calendar, Tag, Image, X, CheckCircle2, Plus } from 'lucide-react';
import FormField from '../components/ui/FormField.jsx';
import Alert from '../components/ui/Alert.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import api, { ApiError } from '../lib/api.js';
import { categoryLabels, categoryIcons } from '../lib/utils.js';

const CATEGORIES = Object.keys(categoryLabels);

const INITIAL = {
  type: 'lost',
  title: '',
  description: '',
  category: '',
  location: '',
  date: new Date().toISOString().slice(0, 10),
  imageUrls: [],
  tags: [],
};

export default function ReportPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL);
  const [tagInput, setTagInput] = useState('');
  const [imgInput, setImgInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [done, setDone] = useState(null);

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setFieldErrors((e) => ({ ...e, [key]: '' }));
    setError('');
  };

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !form.tags.includes(t) && form.tags.length < 10) {
      set('tags', [...form.tags, t]);
      setTagInput('');
    }
  };

  const removeTag = (t) => set('tags', form.tags.filter((x) => x !== t));

  const addImage = () => {
    const url = imgInput.trim();
    if (url && !form.imageUrls.includes(url) && form.imageUrls.length < 5) {
      set('imageUrls', [...form.imageUrls, url]);
      setImgInput('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);

    try {
      const payload = {
        ...form,
        date: new Date(form.date).toISOString(),
      };
      const { data } = await api.post('/items', payload);
      setDone(data.data);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.errors?.length) {
          const fe = {};
          err.errors.forEach(({ field, message }) => { fe[field] = message; });
          setFieldErrors(fe);
          setError('Please fix the errors below.');
        } else {
          setError(err.message);
        }
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-10 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-success" />
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-2">Item reported!</h2>
          <p className="text-sm text-text-secondary mb-6 leading-relaxed">
            Your {form.type} item report is now live. The community can see it and reach out.
          </p>
          <div className="flex flex-col gap-2">
            <Link to={`/items/${done.id}`} className="btn-primary w-full justify-center">View your report</Link>
            <button onClick={() => { setForm(INITIAL); setDone(null); }} className="btn-secondary w-full justify-center">
              Report another item
            </button>
            <Link to="/dashboard" className="btn-ghost w-full justify-center text-sm">Go to dashboard</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-text-primary mb-1">Report an Item</h1>
          <p className="text-sm text-text-secondary mb-7">
            Fill in the details to help others find or return this item.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Alert message={error} type="error" onDismiss={() => setError('')} />

            {/* Type toggle */}
            <div className="card p-5">
              <label className="label mb-3">Item type <span className="text-error">*</span></label>
              <div className="grid grid-cols-2 gap-3">
                {['lost', 'found'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => set('type', t)}
                    className={`py-3.5 rounded-xl border-2 text-sm font-semibold transition-all duration-150 capitalize ${
                      form.type === t
                        ? t === 'lost'
                          ? 'border-error bg-red-50 text-error'
                          : 'border-success bg-emerald-50 text-success'
                        : 'border-border bg-white text-text-secondary hover:border-navy-200'
                    }`}
                  >
                    {t === 'lost' ? '😟 I lost something' : '🎉 I found something'}
                  </button>
                ))}
              </div>
            </div>

            {/* Core fields */}
            <div className="card p-5 space-y-4">
              <FormField label="Title" error={fieldErrors.title} required
                hint="Short and descriptive. e.g. 'Blue Samsung Galaxy A54'">
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => set('title', e.target.value)}
                  placeholder="What is the item?"
                  className={`input ${fieldErrors.title ? 'border-error' : ''}`}
                  maxLength={120}
                />
              </FormField>

              <FormField label="Description" error={fieldErrors.description} required
                hint="Include color, brand, distinguishing features, and any other helpful details.">
                <textarea
                  value={form.description}
                  onChange={(e) => set('description', e.target.value)}
                  placeholder="Describe the item in detail…"
                  rows={4}
                  className={`input resize-none ${fieldErrors.description ? 'border-error' : ''}`}
                  maxLength={2000}
                />
                <span className="text-xs text-text-secondary text-right block">{form.description.length}/2000</span>
              </FormField>

              <FormField label="Category" error={fieldErrors.category} required>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => set('category', cat)}
                      className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-center transition-all duration-150 ${
                        form.category === cat
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-border bg-white hover:border-navy-200'
                      }`}
                    >
                      <span className="text-xl">{categoryIcons[cat]}</span>
                      <span className={`text-[10px] font-medium leading-tight ${form.category === cat ? 'text-blue-600' : 'text-text-secondary'}`}>
                        {categoryLabels[cat]}
                      </span>
                    </button>
                  ))}
                </div>
                {fieldErrors.category && <p className="text-xs text-error font-medium">{fieldErrors.category}</p>}
              </FormField>
            </div>

            {/* Location & date */}
            <div className="card p-5 space-y-4">
              <FormField label="Location" error={fieldErrors.location} required
                hint="Where was the item lost or found? Be specific.">
                <div className="relative">
                  <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => set('location', e.target.value)}
                    placeholder="e.g. Main library, Room 204"
                    className={`input pl-10 ${fieldErrors.location ? 'border-error' : ''}`}
                  />
                </div>
              </FormField>

              <FormField label="Date" error={fieldErrors.date} required
                hint="When was the item lost or found?">
                <div className="relative">
                  <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => set('date', e.target.value)}
                    max={new Date().toISOString().slice(0, 10)}
                    className={`input pl-10 ${fieldErrors.date ? 'border-error' : ''}`}
                  />
                </div>
              </FormField>
            </div>

            {/* Image URLs */}
            <div className="card p-5 space-y-3">
              <FormField label="Image URLs" hint="Add up to 5 image URLs to help people identify the item (optional).">
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={imgInput}
                    onChange={(e) => setImgInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
                    placeholder="https://example.com/image.jpg"
                    className="input text-sm flex-1"
                  />
                  <button
                    type="button"
                    onClick={addImage}
                    disabled={form.imageUrls.length >= 5}
                    className="btn-secondary px-4 text-sm disabled:opacity-40"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </FormField>
              {form.imageUrls.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.imageUrls.map((url, i) => (
                    <div key={i} className="relative">
                      <img src={url} alt="" className="w-16 h-16 object-cover rounded-lg border border-border" onError={(e) => e.target.style.display = 'none'} />
                      <button
                        type="button"
                        onClick={() => set('imageUrls', form.imageUrls.filter((_, j) => j !== i))}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-error text-white flex items-center justify-center hover:bg-red-700 transition-colors"
                      >
                        <X size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="card p-5 space-y-3">
              <FormField label="Tags" hint="Add keywords to help people find this item (optional, max 10).">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                      placeholder="e.g. black, leather, zipper"
                      className="input pl-10 text-sm"
                      maxLength={30}
                    />
                  </div>
                  <button type="button" onClick={addTag} className="btn-secondary px-4 text-sm">
                    <Plus size={15} />
                  </button>
                </div>
                {form.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {form.tags.map((t) => (
                      <span key={t} className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-medium">
                        {t}
                        <button type="button" onClick={() => removeTag(t)} className="hover:bg-blue-100 rounded-full p-0.5 transition-colors">
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </FormField>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 text-base">
              {loading ? <LoadingSpinner size="sm" /> : `Submit ${form.type} report`}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
