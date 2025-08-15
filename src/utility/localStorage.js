const getStorageJobApplication = () => {
  const storageJobApplication = localStorage.getItem("job-application");
  if (storageJobApplication) {
    return JSON.parse(storageJobApplication);
  }
  return [];
};

const saveJobApplication = (id) => {
  const storageJobApplicationId = getStorageJobApplication();
  const exists = storageJobApplicationId.find((jobId) => jobId === id);

  if (!exists) {
    storageJobApplicationId.push(id);
    localStorage.setItem(
      "job-application",
      JSON.stringify(storageJobApplicationId)
    );
  }
};

export { getStorageJobApplication, saveJobApplication };
