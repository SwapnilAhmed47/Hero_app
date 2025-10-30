import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from './Context';
import appImg from "../../assets/demo-app (1).webp";
import dImg from "../../assets/icon-downloads.png";
import rImg from "../../assets/icon-ratings.png";


const getAppsFromStorage = () => {
  try {
    const data = localStorage.getItem('app');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error(e);
    return [];
  }
};

const Installation = () => {
  const { setToggle } = useContext(AuthContext);
  const [appList, setAppList] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');

  useEffect(() => {
    const existingList = getAppsFromStorage();
    if (existingList && Array.isArray(existingList)) {
      setAppList(existingList);
    }
  }, []);

  
  const handleRemove = (id) => {
    setToggle(false);
    const updatedList = appList.filter(p => p.id !== id);
    setAppList(updatedList);
    localStorage.setItem('app', JSON.stringify(updatedList));
  };

  // Sort apps based on size
  const sortedItem = () => {
    if (sortOrder === "size-asc") return [...appList].sort((a, b) => a.size - b.size);
    if (sortOrder === "size-dsc") return [...appList].sort((a, b) => b.size - a.size);
    return appList;
  };

  if (!appList) return <p>Loading apps...</p>;

  return (
    <div className='container mx-auto mt-10'>
      <div className='flex justify-between items-center'>
        <h1 className='text-2xl font-semibold'>{appList.length} App{appList.length !== 1 && 's'} found</h1>
        <div>
          <label className='form-control w-full max-w-xs'>
            <select
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
              className='select select-bordered'
            >
              <option value='none'>Sort by size</option>
              <option value='size-asc'>Low to High</option>
              <option value='size-dsc'>High to Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className='mt-10'>
        {sortedItem().length > 0 ? (
          sortedItem().map(app => (
            <div key={app.id} className='flex p-5 bg-white mb-5 justify-between items-center rounded-xl'>
              <div className='flex items-center gap-5'>
                <img className='w-[80px] rounded-xl' src={appImg} alt={app.title} />
                <div className='flex flex-col gap-2'>
                  <h1 className='font-medium text-[20px]'>{app.title}</h1>
                  <div className='flex gap-5'>
                    <div className='flex items-center gap-1'>
                      <img className='w-[15px]' src={dImg} alt="downloads" />
                      <p className='text-[#00D390]'>{app.downloads}</p>
                    </div>
                    <div className='flex items-center gap-1'>
                      <img className='w-[15px]' src={rImg} alt="rating" />
                      <p className='text-[#FF8811]'>{app.ratingAvg}</p>
                    </div>
                    <p>{app.size} MB</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleRemove(app.id)}
                className='btn bg-[#00D390] rounded-xl text-white'
              >
                Uninstall
              </button>
            </div>
          ))
        ) : (
          <h1 className='md:text-4xl font-semibold text-center'>No Apps Installed</h1>
        )}
      </div>
    </div>
  );
};

export default Installation;
