import { useState } from 'react';
import { RxAvatar } from "react-icons/rx";
import assets from '../assets/assets';
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const [imagePreview, setImagePreview] = useState(null);

  const navigate = useNavigate();
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = () => {
    navigate('/');
  }

  return (
    <div className='h-screen backdrop-blur-3xl md:backdrop-blur-2xl flex items-center justify-center  px-4 py-12'>

      <div className='bg-[#1c1f3a]/10 backdrop-blur-2xl w-full max-w-5xl px-6 md:px-10 py-5 rounded-2xl shadow-2xl border border-gray-700 flex flex-col md:flex-row gap-10'>

        {/* Profile Form */}
        <div className='flex-1'>
          <div className='justify-between flex items-center mb-8 '>
            <h2 className='text-3xl font-bold text-white '>Edit Profile</h2>
            <div className=" p-2 items-center flex justify-end md:hidden text-white ">
              <IoMdCloseCircleOutline className="w-8 h-8 items-end cursor-pointer " onClick={() => navigate('/')} />
            </div>
          </div>

          <form onSubmit={() => handleProfileSubmit()} className='flex flex-col gap-3'>

            {/* Profile Picture Upload */}
            <div>
              <div className="flex items-center gap-4">
                {/* Preview */}
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className='h-16 w-16 object-cover rounded-full border-2 border-indigo-500 shadow'
                  />
                ) : (
                  <div className='h-16 w-16 rounded-full bg-[#1c1f3a]/50 flex items-center justify-center text-gray-400 text-xl border border-gray-600'>
                    <RxAvatar />
                  </div>
                )}
                {/* Custom File Input */}
                <label className='cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition duration-200'>
                  Choose Image
                  <input
                    type="file"
                    accept="image/*"
                    id="profilePic"
                    name="profilePic"
                    onChange={handleImageChange}
                    className='hidden'
                  />
                </label>
              </div>
            </div>

            {/* Profile Name */}
            <div>
              <label className='text-white block mb-1' htmlFor="profileName">Name</label>
              <input
                type="text"
                id="profileName"
                placeholder='Enter your name'
                className='w-full px-4 py-3 rounded-lg bg-[#1c1f3a]/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500'
              />
            </div>

            {/* Bio */}
            <div>
              <label className='text-white block mb-1' htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                placeholder='Write something about yourself...'
                rows="4"
                className='w-full px-4 py-3 rounded-lg bg-[#1c1f3a]/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none'
              />
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className='mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200'
            >
              Save Changes
            </button>
          </form>
        </div>

        {/* Side Image / Logo */}
        <div className='flex-1 flex items-center justify-center'>
          <img
            src={assets.logo_icon}
            alt="Logo"
            className='max-h-64 h-46 object-contain drop-shadow-lg hover:grayscale-0 transition duration-300'
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
