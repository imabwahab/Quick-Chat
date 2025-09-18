import { useState } from 'react';
import { RxAvatar } from "react-icons/rx";
import { FiCamera } from "react-icons/fi";
import { IoMdArrowBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BIO_MAX = 200;

const ProfilePage = () => {
  const { authUser, updateProfile } = useAuth();

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(authUser?.profilePic || null);
  const [name, setName] = useState(authUser?.fullName || '');
  const [bio, setBio] = useState(authUser?.bio || '');
  const [isSaving, setIsSaving] = useState(false);

  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    if (!selectedImage) {
      const ok = await updateProfile({ fullName: name, bio });
      setIsSaving(false);
      if (ok) navigate('/');
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(selectedImage);
    reader.onload = async () => {
      const ok = await updateProfile({ profilePic: reader.result, fullName: name, bio });
      setIsSaving(false);
      if (ok) navigate('/');
    };
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-surface2 text-fg placeholder-faint border border-line focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition';

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border border-line bg-surface/80 backdrop-blur-xl shadow-2xl overflow-hidden">

        {/* Cover band */}
        <div className="relative h-32">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(28rem 14rem at 30% 0%, rgba(86,168,255,0.30), transparent 70%), linear-gradient(180deg, #16202e 0%, #111824 100%)',
            }}
          />
          <button
            onClick={() => navigate('/')}
            className="absolute top-4 left-4 p-2 rounded-lg bg-ground/40 text-fg/90 hover:bg-ground/70 backdrop-blur transition"
            aria-label="Back to chats"
          >
            <IoMdArrowBack className="w-5 h-5" />
          </button>
          <span className="absolute top-5 right-5 font-mono text-[10px] tracking-widest text-fg/70">
            EDIT PROFILE
          </span>
        </div>

        <div className="px-8 md:px-10 pb-8 md:pb-10">
          {/* Avatar overlapping the band */}
          <div className="-mt-12 flex items-end gap-4">
            <label className="relative cursor-pointer group shrink-0" title="Change photo">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-24 w-24 object-cover rounded-2xl border-2 border-surface ring-1 ring-line shadow-lg"
                />
              ) : (
                <div className="h-24 w-24 rounded-2xl bg-surface2 flex items-center justify-center text-faint text-4xl border-2 border-surface ring-1 ring-line shadow-lg">
                  <RxAvatar />
                </div>
              )}
              <span className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full bg-accent text-accentink flex items-center justify-center border-2 border-surface shadow group-hover:brightness-110 transition">
                <FiCamera className="w-4 h-4" />
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            <div className="min-w-0 pb-1">
              <p className="font-display text-lg font-semibold text-fg truncate">
                {name || 'Your name'}
              </p>
              {authUser?.email && (
                <p className="font-mono text-xs text-faint truncate">{authUser.email}</p>
              )}
            </div>
          </div>

          <form onSubmit={handleProfileSubmit} className="flex flex-col gap-5 mt-8">
            {/* Name */}
            <div>
              <label className="font-mono text-[11px] tracking-widest text-muted block mb-2" htmlFor="profileName">
                NAME
              </label>
              <input
                type="text"
                id="profileName"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={inputClass}
              />
            </div>

            {/* Bio */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-mono text-[11px] tracking-widest text-muted" htmlFor="bio">
                  BIO
                </label>
                <span className={`font-mono text-[10px] ${bio.length >= BIO_MAX ? 'text-accent' : 'text-faint'}`}>
                  {bio.length}/{BIO_MAX}
                </span>
              </div>
              <textarea
                id="bio"
                placeholder="Write something about yourself…"
                rows="4"
                maxLength={BIO_MAX}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="flex gap-3 mt-1">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 bg-surface2 hover:bg-line text-fg font-medium py-3 px-6 rounded-xl border border-line transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-accent hover:brightness-110 text-accentink font-medium py-3 px-6 rounded-xl transition disabled:opacity-40"
              >
                {isSaving ? 'Saving…' : 'Save changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
