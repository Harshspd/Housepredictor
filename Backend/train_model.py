import joblib
from sklearn.linear_model import LinearRegression
import numpy as np

# Dummy data
X = np.array([[1000, 2, 1],
              [1500, 3, 2],
              [2000, 4, 3],
              [1200, 2, 2],
              [1800, 3, 3]])
y = np.array([50, 80, 120, 60, 100])  # prices in lakhs

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, "model.pkl")
print("✅ Model trained and saved as model.pkl")
