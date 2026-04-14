# Neuromind AI - Brain Tumor Detector

Neuromind AI is a robust web application built using a custom Convolutional Neural Network (CNN) in TensorFlow & Keras, wrapped in a high-performance **FastAPI** backend, and presented through an ultra-vibrant, premium glassmorphism frontend interface.

**Semester 4 Project Team:**
- Priyal (S24cseu2582)
- Astha Karanwal (s24cseu2570)

---

## 🚀 How to Run the Project Locally (VS Code)

Follow these complete step-by-step instructions to install all dependencies and run the entire AI backend and web interface on your local machine using Visual Studio Code.

### Step 1: Open the Project in VS Code
1. Open **Visual Studio Code**.
2. Go to `File > Open Folder...` and select the `Brain-Tumor-Detection` project folder.

### Step 2: Set Up Virtual Environment (Highly Recommended)
Open the integrated terminal in VS Code by pressing `` Ctrl + ` `` (or `View > Terminal`), then run:

```bash
# 1. Create a virtual environment named "venv"
python -m venv venv

# 2. Activate the virtual environment
# On Windows:
venv\Scripts\activate

# On Mac/Linux:
source venv/bin/activate
```
*(Note: Once activated, you will see `(venv)` appear at the start of your terminal line.)*

### Step 3: Install Required Dependencies
With your terminal active, install the required packages using the `requirements.txt` file:
```bash
pip install -r requirements.txt
```
*(This installs FastAPI for the server, TensorFlow for the AI model, and OpenCV/Imutils for image preprocessing.)*

### Step 4: Run the Application Server
Start the high-performance FastAPI server using Uvicorn by running this exact command in the terminal:
```bash
python -m uvicorn app:app --port 8000 --reload
```
You will see output indicating that the Uvicorn application is running successfully.

### Step 5: Access the Web UI
Open any modern web browser (like Chrome or Edge) and navigate to:
👉 **[http://localhost:8000](http://localhost:8000)**

Simply drag and drop an MRI scan into the scanning zone and click **Analyze Scan** to see the custom AI process the image!

---

## Data and Machine Learning Implementations

Building a detection model using a convolutional neural network in Tensorflow & Keras.<br>
Used a brain MRI images data founded on Kaggle. You can find it [here](https://www.kaggle.com/navoneel/brain-mri-images-for-brain-tumor-detection).<br>

**About the data:**<br>
The dataset contains 2 folders: yes and no which contains 253 Brain MRI Images. The folder yes contains 155 Brain MRI Images that are tumorous and the folder no contains 98 Brain MRI Images that are non-tumorous.

### Data Preprocessing Step-by-Step

For every image, the following preprocessing steps were applied directly matching our real-time backend API:

1. **Grayscale & Blurring**: Convert to grayscale and apply Gaussian Blur mathematically.
2. **Threshold & Contouring**: Crop the part of the image that contains only the brain (which is the most important part of the image) using OpenCV erosion/dilation.
3. **Resizing**: Resize the image to have a shape of (240, 240, 3)=(image_width, image_height, number of channels): because images in the dataset come in different sizes. So, all images should have the same shape to feed it as an input to the neural network.
4. **Normalization**: Apply normalization to scale pixel values to the range 0-1.

### Neural Network Architecture

This is the architecture that I've built:

![Neural Network Architecture](convnet_architecture.jpg)

**Understanding the architecture:**<br>
Each input x (image) has a shape of (240, 240, 3) and is fed into the neural network. And, it goes through the following layers:<br>

1. A Zero Padding layer with a pool size of (2, 2).
2. A convolutional layer with 32 filters, with a filter size of (7, 7) and a stride equal to 1.
3. A batch normalization layer to normalize pixel values to speed up computation.
4. A ReLU activation layer.
5. A Max Pooling layer with f=4 and s=4.
6. A Max Pooling layer with f=4 and s=4, same as before.
7. A flatten layer in order to flatten the 3-dimensional matrix into a one-dimensional vector.
8. A Dense (output unit) fully connected layer with one neuron with a sigmoid activation (since this is a binary classification task).

# Results

Now, the best model (the one with the best validation accuracy) detects brain tumor with:<br>

**88.7%** accuracy on the **test set**.<br>
**0.88** f1 score on the **test set**.<br>
These results are very good considering that the data is balanced.

**Performance table of the best model:**

| <!-- -->  | Validation set | Test set |
| --------- | -------------- | -------- |
| Accuracy  | 91%            | 89%      |
| F1 score  | 0.91           | 0.88     |


Contributes are welcome!
<br>Thank you!
