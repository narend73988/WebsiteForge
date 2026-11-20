
const STORAGE_KEY = 'websiteforge_business_profile_v1';

// Save business information
export function saveBusinessData(businessData) {

  try {

    const data = JSON.stringify(businessData);

    localStorage.setItem(STORAGE_KEY, data);

    return true;

  } catch (error) {

    console.error('Error saving business data:', error);

    return false;

  }

}

// Retrieve saved business information
export function getBusinessData() {

  try {

    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
      return null;
    }

    return JSON.parse(data);

  } catch (error) {

    console.error('Error retrieving business data:', error);

    return null;

  }

}

// Remove saved business information
export function deleteBusinessData() {

  try {

    localStorage.removeItem(STORAGE_KEY);

    return true;

  } catch (error) {

    console.error('Error deleting business data:', error);

    return false;

  }

}
