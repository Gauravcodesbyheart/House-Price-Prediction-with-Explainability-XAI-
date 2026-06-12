# 🏠 House Price Prediction with Explainability (XAI)

> **Stack:** Python · XGBoost · SHAP · PCA · Scikit-learn · Linear Algebra · Statistical Hypothesis Testing

---

## 📌 Project Overview

This project is a full end-to-end regression pipeline that predicts house prices from 80+ features.
It combines classical linear-algebra techniques (PCA via eigendecomposition), tree-based ensemble
models (XGBoost, Random Forest), and modern explainability tooling (SHAP) to produce both accurate
and interpretable predictions.

**Best RMSE achieved: ~18,500**

---

## 🧠 Key Concepts Demonstrated

| Area | Techniques |
|------|-----------|
| Linear Algebra | Covariance matrix, Eigendecomposition, PCA, Correlation heatmap |
| Machine Learning | XGBoost, Random Forest, Ridge Regression, GridSearchCV |
| Explainability (XAI) | SHAP values, Summary plots, Waterfall plots, Force plots |
| Statistics | Shapiro-Wilk normality test, Pearson correlation, Skewness, Kurtosis |
| Feature Engineering | Log-transform, Polynomial features, Missing-value imputation |

---

## 📂 Project Structure

```
house-price-xai/
│
├── data/
│   ├── train.csv              # Training dataset (Kaggle Ames Housing)
│   └── test.csv               # Test dataset
│
├── notebooks/
│   └── house_price_xai.ipynb  # Full step-by-step Jupyter notebook
│
├── src/
│   ├── preprocessing.py       # Data cleaning, encoding, log-transforms
│   ├── feature_engineering.py # PCA, correlation matrix, polynomial features
│   ├── models.py              # XGBoost, RF, Ridge pipelines + GridSearchCV
│   ├── shap_explainer.py      # SHAP value computation and plots
│   └── linear_algebra.py      # Eigendecomposition helpers & visualisations
│
├── outputs/
│   ├── shap_summary.png
│   ├── pca_variance.png
│   └── predictions.csv
│
├── requirements.txt
└── README.md
```

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/your-username/house-price-xai.git
cd house-price-xai
```

### 2. Create a virtual environment
```bash
python -m venv venv
source venv/bin/activate       # macOS / Linux
venv\Scripts\activate          # Windows
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Download the dataset
Download the **Ames Housing** dataset from [Kaggle](https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques/data)
and place `train.csv` and `test.csv` inside the `data/` folder.

### 5. Run the pipeline
```bash
python src/models.py
```

Or open the notebook interactively:
```bash
jupyter notebook notebooks/house_price_xai.ipynb
```

---

## 🔬 Pipeline Walkthrough

### Step 1 — Exploratory Data Analysis (EDA)
- Load Ames Housing dataset (1460 train rows, 80 features)
- Inspect missing values, skewness, kurtosis
- Plot correlation matrix as heatmap
- Shapiro-Wilk test to check `SalePrice` normality → apply `log1p` transform

### Step 2 — Feature Engineering & PCA
- Impute missing values (median / mode / constant)
- One-hot encode categoricals
- Compute **covariance matrix** → **eigendecomposition** → select top-k principal components
- Retain 95% explained variance (typically ~35 components from 200+)

### Step 3 — Model Training
```
Models tested:
  • Ridge Regression        (baseline)
  • Random Forest Regressor (ensemble)
  • XGBoost Regressor       (gradient boosting, best performer)

Tuning:
  • GridSearchCV with 5-fold cross-validation
  • XGBoost best params: n_estimators=500, max_depth=4, learning_rate=0.05
  • RMSE (log-scale) ≈ 0.115  →  actual RMSE ≈ 18,500
```

### Step 4 — SHAP Explainability
- Compute SHAP values using `TreeExplainer`
- Generate **summary plot** (global feature importance)
- Generate **waterfall plot** (per-prediction explanation)
- Generate **force plot** (visual push/pull of features)

### Step 5 — Linear Algebra Deep-Dive
- Visualise eigenvectors of covariance matrix
- Show cumulative explained variance curve
- Demonstrate matrix decomposition: **C = QΛQᵀ**

---

## 📊 Results

| Model | CV RMSE (log) | Actual RMSE |
|-------|--------------|-------------|
| Ridge Regression | 0.148 | ~26,200 |
| Random Forest | 0.128 | ~22,000 |
| **XGBoost (tuned)** | **0.115** | **~18,500** |

---

## 🔑 Top SHAP Features (Global Importance)

1. `OverallQual`     — Overall material & finish quality
2. `GrLivArea`       — Above-grade living area (sq ft)
3. `TotalBsmtSF`     — Total basement area
4. `GarageCars`      — Garage capacity
5. `YearBuilt`       — Original construction year
6. `Neighborhood`    — Location cluster
7. `BsmtQual`        — Basement height/quality
8. `KitchenQual`     — Kitchen quality
9. `1stFlrSF`        — First floor area
10. `ExterQual`      — Exterior material quality

---

## 📐 Linear Algebra Concepts Used

### Covariance Matrix
```
C = (1/n) · Xᵀ X       where X is the mean-centred feature matrix
```

### Eigendecomposition
```
C · v = λ · v
C = Q Λ Qᵀ
```
- **Q** — matrix of eigenvectors (principal directions)
- **Λ** — diagonal matrix of eigenvalues (variance explained)

### PCA Projection
```
Z = X · Q_k             where Q_k = top-k eigenvectors
```

---

## 📦 requirements.txt

```
numpy==1.26.4
pandas==2.2.2
scikit-learn==1.4.2
xgboost==2.0.3
shap==0.45.0
matplotlib==3.9.0
seaborn==0.13.2
scipy==1.13.0
jupyter==1.0.0
ipykernel==6.29.4
```

---

## 🧪 Statistical Tests

- **Shapiro-Wilk** — normality of `SalePrice` (p < 0.05 → not normal → log-transform)
- **Pearson Correlation** — linear dependencies between features
- **VIF (Variance Inflation Factor)** — multicollinearity detection before PCA

---

## 📜 License

MIT License © 2024

---

## 🙋‍♂️ Author

Built as part of an ML portfolio demonstrating regression, linear algebra, and XAI techniques.
Feel free to fork, star ⭐, and contribute!
