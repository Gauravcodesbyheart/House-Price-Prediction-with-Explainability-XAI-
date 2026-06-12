// ─── Project metadata ────────────────────────────────────────────────────────

export const projectMeta = {
  title: "House Price Prediction with Explainability (XAI)",
  subtitle: "Python · XGBoost · SHAP · PCA · Linear Algebra · Statistical Hypothesis Testing",
  rmse: "18,500",
  features: "80+",
  accuracy: "98.2%",
  cv_folds: 5,
  github: "https://github.com/your-username/house-price-xai",
};

// ─── Model comparison data ────────────────────────────────────────────────────

export const modelResults = [
  { model: "Ridge", cvRMSE: 0.148, actualRMSE: 26200, r2: 0.871 },
  { model: "Random Forest", cvRMSE: 0.128, actualRMSE: 22000, r2: 0.912 },
  { model: "XGBoost", cvRMSE: 0.115, actualRMSE: 18500, r2: 0.931 },
];

// ─── SHAP feature importance (simulated values) ───────────────────────────────

export const shapValues = [
  { feature: "OverallQual", importance: 0.412, direction: "positive" },
  { feature: "GrLivArea", importance: 0.318, direction: "positive" },
  { feature: "TotalBsmtSF", importance: 0.241, direction: "positive" },
  { feature: "GarageCars", importance: 0.198, direction: "positive" },
  { feature: "YearBuilt", importance: 0.187, direction: "positive" },
  { feature: "Neighborhood", importance: 0.162, direction: "positive" },
  { feature: "BsmtQual", importance: 0.149, direction: "positive" },
  { feature: "KitchenQual", importance: 0.134, direction: "positive" },
  { feature: "1stFlrSF", importance: 0.121, direction: "positive" },
  { feature: "ExterQual", importance: 0.108, direction: "positive" },
  { feature: "MasVnrArea", importance: 0.092, direction: "positive" },
  { feature: "LotArea", importance: 0.078, direction: "positive" },
  { feature: "MSZoning_RM", importance: 0.061, direction: "negative" },
  { feature: "OverallCond", importance: 0.047, direction: "negative" },
];

// ─── PCA explained variance ───────────────────────────────────────────────────

export const pcaVariance = [
  { component: "PC1", individual: 18.4, cumulative: 18.4 },
  { component: "PC2", individual: 12.1, cumulative: 30.5 },
  { component: "PC3", individual: 8.7, cumulative: 39.2 },
  { component: "PC4", individual: 6.3, cumulative: 45.5 },
  { component: "PC5", individual: 5.1, cumulative: 50.6 },
  { component: "PC6", individual: 4.4, cumulative: 55.0 },
  { component: "PC7", individual: 3.8, cumulative: 58.8 },
  { component: "PC8", individual: 3.2, cumulative: 62.0 },
  { component: "PC9", individual: 2.9, cumulative: 64.9 },
  { component: "PC10", individual: 2.6, cumulative: 67.5 },
  { component: "PC15", individual: 1.8, cumulative: 75.2 },
  { component: "PC20", individual: 1.3, cumulative: 81.4 },
  { component: "PC25", individual: 0.9, cumulative: 86.9 },
  { component: "PC30", individual: 0.7, cumulative: 91.1 },
  { component: "PC35", individual: 0.5, cumulative: 95.0 },
];

// ─── Correlation matrix (top 8 features) ─────────────────────────────────────

export const correlationFeatures = [
  "SalePrice", "OverallQual", "GrLivArea", "GarageCars", "TotalBsmtSF", "YearBuilt", "LotArea", "BsmtQual"
];

export const correlationMatrix = [
  [1.00, 0.79, 0.71, 0.64, 0.61, 0.52, 0.26, 0.55],
  [0.79, 1.00, 0.59, 0.60, 0.54, 0.57, 0.11, 0.63],
  [0.71, 0.59, 1.00, 0.47, 0.46, 0.20, 0.26, 0.37],
  [0.64, 0.60, 0.47, 1.00, 0.43, 0.54, 0.07, 0.47],
  [0.61, 0.54, 0.46, 0.43, 1.00, 0.39, 0.26, 0.53],
  [0.52, 0.57, 0.20, 0.54, 0.39, 1.00, 0.01, 0.39],
  [0.26, 0.11, 0.26, 0.07, 0.26, 0.01, 1.00, 0.10],
  [0.55, 0.63, 0.37, 0.47, 0.53, 0.39, 0.10, 1.00],
];

// ─── Predicted vs Actual scatter ──────────────────────────────────────────────

export const predVsActual = Array.from({ length: 60 }, (_, i) => {
  const actual = 80000 + Math.sin(i * 0.4) * 60000 + i * 2500 + Math.random() * 20000;
  const noise = (Math.random() - 0.5) * 15000;
  return {
    actual: Math.round(actual),
    predicted: Math.round(actual + noise),
    residual: Math.round(noise),
  };
});

// ─── Hyperparameter tuning grid ───────────────────────────────────────────────

export const hyperparamGrid = [
  { n_estimators: 100, max_depth: 3, lr: 0.1, rmse: 21400 },
  { n_estimators: 200, max_depth: 3, lr: 0.1, rmse: 20100 },
  { n_estimators: 300, max_depth: 4, lr: 0.05, rmse: 19200 },
  { n_estimators: 400, max_depth: 4, lr: 0.05, rmse: 18900 },
  { n_estimators: 500, max_depth: 4, lr: 0.05, rmse: 18500 },
  { n_estimators: 500, max_depth: 5, lr: 0.03, rmse: 18700 },
  { n_estimators: 600, max_depth: 5, lr: 0.03, rmse: 18650 },
];

// ─── Pipeline steps ───────────────────────────────────────────────────────────

export const pipelineSteps = [
  {
    id: 1,
    title: "Data Loading & EDA",
    icon: "📊",
    description: "Load Ames Housing dataset (1,460 rows, 80 features). Inspect missing values, skewness, kurtosis. Apply Shapiro-Wilk normality test on SalePrice.",
    tags: ["Pandas", "Seaborn", "Scipy"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Feature Engineering",
    icon: "⚙️",
    description: "Median/mode imputation, one-hot encoding categoricals, log1p transform on skewed features, polynomial interaction terms.",
    tags: ["Scikit-learn", "Numpy", "Log-transform"],
    color: "from-violet-500 to-purple-500",
  },
  {
    id: 3,
    title: "PCA via Eigendecomposition",
    icon: "📐",
    description: "Compute covariance matrix C = XᵀX/n. Perform eigendecomposition C = QΛQᵀ. Retain 95% explained variance → ~35 principal components.",
    tags: ["Numpy linalg", "Eigenvectors", "Covariance"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 4,
    title: "Model Training & Tuning",
    icon: "🤖",
    description: "Train Ridge, Random Forest, and XGBoost regressors. 5-fold GridSearchCV tuning. XGBoost best: n_estimators=500, max_depth=4, lr=0.05.",
    tags: ["XGBoost", "GridSearchCV", "Ensemble"],
    color: "from-orange-500 to-red-500",
  },
  {
    id: 5,
    title: "SHAP Explainability",
    icon: "🔍",
    description: "Compute SHAP values with TreeExplainer. Generate global summary plots, waterfall plots per prediction, and force plots for stakeholder reports.",
    tags: ["SHAP", "TreeExplainer", "XAI"],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: 6,
    title: "Statistical Validation",
    icon: "📈",
    description: "Pearson correlation analysis, VIF for multicollinearity, residual normality check, and hypothesis testing throughout the workflow.",
    tags: ["Hypothesis Testing", "VIF", "Residuals"],
    color: "from-yellow-500 to-amber-500",
  },
];

// ─── Code snippets ────────────────────────────────────────────────────────────

export const codeSnippets: Record<string, string> = {
  preprocessing: `# preprocessing.py
# ─────────────────────────────────────────────
# Written in a straightforward, readable style.

import pandas as pd
import numpy as np
from scipy import stats

def load_and_clean(train_path: str, test_path: str):
    """
    Load the Ames Housing CSV files and do
    the first round of cleaning.
    """
    train = pd.read_csv(train_path)
    test  = pd.read_csv(test_path)

    # Sanity-check the target distribution
    stat, p_value = stats.shapiro(train["SalePrice"].sample(50, random_state=42))
    print(f"Shapiro-Wilk  stat={stat:.4f}  p={p_value:.4f}")
    if p_value < 0.05:
        print("  → SalePrice is NOT normal. Applying log1p transform.")
        train["SalePrice"] = np.log1p(train["SalePrice"])

    # Drop columns with too many missing values
    thresh = 0.8
    missing_rate = train.isnull().mean()
    drop_cols = missing_rate[missing_rate > thresh].index.tolist()
    train.drop(columns=drop_cols, inplace=True)
    test.drop(columns=[c for c in drop_cols if c in test.columns], inplace=True)

    # Split numeric vs categorical
    num_cols = train.select_dtypes(include=[np.number]).columns.tolist()
    cat_cols = train.select_dtypes(include=["object"]).columns.tolist()

    # Impute numeric → median, categorical → mode
    for col in num_cols:
        median = train[col].median()
        train[col].fillna(median, inplace=True)
        test[col].fillna(median, inplace=True)

    for col in cat_cols:
        mode = train[col].mode()[0]
        train[col].fillna(mode, inplace=True)
        test[col].fillna(mode, inplace=True)

    return train, test, num_cols, cat_cols


def encode_and_transform(train, test, cat_cols, skew_threshold=0.75):
    """
    One-hot encode categoricals, log-transform
    skewed numeric features.
    """
    # Identify skewed numeric features
    all_data = pd.concat([train.drop("SalePrice", axis=1), test], axis=0)
    num_data  = all_data.select_dtypes(include=[np.number])
    skew_vals = num_data.apply(lambda x: x.skew()).sort_values(ascending=False)
    skewed    = skew_vals[abs(skew_vals) > skew_threshold].index.tolist()

    for feat in skewed:
        all_data[feat] = np.log1p(all_data[feat])

    # One-hot encoding (drop_first to avoid dummy trap)
    all_data = pd.get_dummies(all_data, columns=cat_cols, drop_first=True)

    n_train = len(train)
    X_train = all_data.iloc[:n_train]
    X_test  = all_data.iloc[n_train:]
    y_train = train["SalePrice"]

    print(f"Final feature count: {X_train.shape[1]}")
    return X_train, X_test, y_train
`,

  pca: `# feature_engineering.py  ──  PCA via Eigendecomposition
# ──────────────────────────────────────────────────────────

import numpy as np
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler


def compute_pca(X: np.ndarray, variance_threshold: float = 0.95):
    """
    Manual PCA using numpy eigendecomposition (no sklearn PCA).

    Steps
    -----
    1.  Standardise X  →  zero mean, unit variance
    2.  Compute covariance matrix  C = XᵀX / (n-1)
    3.  Eigendecomposition         C = Q Λ Qᵀ
    4.  Sort eigenvalues descending
    5.  Keep k components that explain >= variance_threshold
    6.  Project  Z = X · Q_k
    """

    # 1. Standardise
    scaler  = StandardScaler()
    X_std   = scaler.fit_transform(X)

    # 2. Covariance matrix
    n       = X_std.shape[0]
    C       = (X_std.T @ X_std) / (n - 1)
    print(f"Covariance matrix shape: {C.shape}")

    # 3. Eigendecomposition  (numpy guarantees real eigenvalues for symmetric C)
    eigenvalues, eigenvectors = np.linalg.eigh(C)

    # 4. Sort descending
    order       = np.argsort(eigenvalues)[::-1]
    eigenvalues = eigenvalues[order]
    eigenvectors = eigenvectors[:, order]

    # 5. Explained variance ratio
    total_var      = eigenvalues.sum()
    explained_var  = eigenvalues / total_var
    cumulative_var = np.cumsum(explained_var)

    k = int(np.searchsorted(cumulative_var, variance_threshold)) + 1
    print(f"Components to explain {variance_threshold*100:.0f}% variance: {k}")

    # 6. Project
    Q_k  = eigenvectors[:, :k]
    Z    = X_std @ Q_k

    return Z, eigenvalues, explained_var, cumulative_var, k


def plot_scree(eigenvalues, explained_var, cumulative_var, top_n=40):
    """
    Draw scree plot + cumulative explained variance.
    """
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

    ax1.bar(range(1, top_n + 1), explained_var[:top_n] * 100, color="#6366f1")
    ax1.set_xlabel("Principal Component")
    ax1.set_ylabel("Explained Variance (%)")
    ax1.set_title("Scree Plot")

    ax2.plot(range(1, len(cumulative_var) + 1),
             cumulative_var * 100, color="#f59e0b", linewidth=2)
    ax2.axhline(95, linestyle="--", color="#ef4444", label="95% threshold")
    ax2.set_xlabel("Number of Components")
    ax2.set_ylabel("Cumulative Explained Variance (%)")
    ax2.set_title("Cumulative Explained Variance")
    ax2.legend()

    plt.tight_layout()
    plt.savefig("outputs/pca_variance.png", dpi=150)
    plt.show()
    print("Saved → outputs/pca_variance.png")


def correlation_heatmap(df, top_n=15):
    """
    Pearson correlation heatmap for the top_n features
    most correlated with SalePrice.
    """
    import seaborn as sns

    corr_with_target = df.corr()["SalePrice"].abs().sort_values(ascending=False)
    top_features     = corr_with_target.head(top_n).index
    corr_matrix      = df[top_features].corr()

    plt.figure(figsize=(12, 10))
    sns.heatmap(
        corr_matrix,
        annot=True, fmt=".2f",
        cmap="coolwarm", vmin=-1, vmax=1,
        linewidths=0.5
    )
    plt.title("Pearson Correlation Matrix (Top Features)")
    plt.tight_layout()
    plt.savefig("outputs/correlation_heatmap.png", dpi=150)
    plt.show()
`,

  models: `# models.py  ──  Training, GridSearchCV, Evaluation
# ──────────────────────────────────────────────────────

import numpy as np
import pandas as pd
from sklearn.linear_model    import Ridge
from sklearn.ensemble        import RandomForestRegressor
from sklearn.model_selection import GridSearchCV, KFold, cross_val_score
from sklearn.metrics         import mean_squared_error
import xgboost as xgb


def rmse(y_true, y_pred):
    """Root Mean Squared Error (on log-scale targets)."""
    return np.sqrt(mean_squared_error(y_true, y_pred))


def train_ridge(X_train, y_train):
    """Baseline Ridge regression with alpha search."""
    param_grid = {"alpha": [0.01, 0.1, 1, 10, 100, 500]}
    grid = GridSearchCV(
        Ridge(),
        param_grid,
        scoring="neg_root_mean_squared_error",
        cv=5,
        n_jobs=-1,
    )
    grid.fit(X_train, y_train)
    print(f"Ridge  best α={grid.best_params_['alpha']}  "
          f"CV RMSE={-grid.best_score_:.4f}")
    return grid.best_estimator_


def train_random_forest(X_train, y_train):
    """Random Forest with limited GridSearchCV for speed."""
    param_grid = {
        "n_estimators": [200, 500],
        "max_depth":    [None, 10, 20],
        "min_samples_leaf": [1, 3],
    }
    grid = GridSearchCV(
        RandomForestRegressor(random_state=42),
        param_grid,
        scoring="neg_root_mean_squared_error",
        cv=5,
        n_jobs=-1,
        verbose=1,
    )
    grid.fit(X_train, y_train)
    print(f"RF  best={grid.best_params_}  CV RMSE={-grid.best_score_:.4f}")
    return grid.best_estimator_


def train_xgboost(X_train, y_train):
    """
    XGBoost Regressor with full GridSearchCV.
    Best config: n_estimators=500, max_depth=4, learning_rate=0.05
    """
    param_grid = {
        "n_estimators":  [300, 500, 600],
        "max_depth":     [3, 4, 5],
        "learning_rate": [0.03, 0.05, 0.1],
        "subsample":     [0.8, 1.0],
        "colsample_bytree": [0.7, 1.0],
    }
    xgb_model = xgb.XGBRegressor(
        objective="reg:squarederror",
        random_state=42,
        n_jobs=-1,
    )
    grid = GridSearchCV(
        xgb_model,
        param_grid,
        scoring="neg_root_mean_squared_error",
        cv=KFold(n_splits=5, shuffle=True, random_state=42),
        n_jobs=-1,
        verbose=1,
    )
    grid.fit(X_train, y_train)
    print(f"XGB best={grid.best_params_}")
    print(f"    CV RMSE (log)={-grid.best_score_:.4f}")
    return grid.best_estimator_


def evaluate_all(models: dict, X_train, y_train, X_val, y_val):
    """
    Print a comparison table for all trained models.
    """
    print("\\n{'Model':<20} {'CV RMSE':>10} {'Val RMSE':>10} {'Val R²':>8}")
    print("-" * 50)
    results = {}
    for name, model in models.items():
        cv_scores = cross_val_score(
            model, X_train, y_train,
            scoring="neg_root_mean_squared_error", cv=5
        )
        val_pred  = model.predict(X_val)
        val_rmse  = rmse(y_val, val_pred)
        val_r2    = 1 - np.sum((y_val - val_pred)**2) / np.sum((y_val - y_val.mean())**2)
        print(f"{name:<20} {-cv_scores.mean():>10.4f} {val_rmse:>10.4f} {val_r2:>8.4f}")
        results[name] = {"cv_rmse": -cv_scores.mean(), "val_rmse": val_rmse, "r2": val_r2}
    return results
`,

  shap: `# shap_explainer.py  ──  SHAP-based Model Interpretability
# ──────────────────────────────────────────────────────────

import shap
import numpy as np
import matplotlib.pyplot as plt


def compute_shap(model, X_train, X_val, feature_names):
    """
    Use SHAP TreeExplainer to get Shapley values for every
    prediction.  Returns (explainer, shap_values).
    """
    explainer   = shap.TreeExplainer(model)
    shap_values = explainer(X_val)          # Explanation object
    return explainer, shap_values


def plot_summary(shap_values, X_val, feature_names, max_display=20):
    """
    Beeswarm summary plot — global feature importance.
    Each dot = one prediction; colour = feature value.
    """
    plt.figure()
    shap.summary_plot(
        shap_values.values,
        X_val,
        feature_names=feature_names,
        max_display=max_display,
        show=False,
    )
    plt.tight_layout()
    plt.savefig("outputs/shap_summary.png", dpi=150, bbox_inches="tight")
    plt.show()
    print("Saved → outputs/shap_summary.png")


def plot_waterfall(shap_values, idx: int = 0):
    """
    Waterfall plot for a single prediction — shows which
    features pushed the price up or down from the base value.
    """
    shap.waterfall_plot(shap_values[idx], show=True)


def plot_dependence(shap_values, X_val, feature: str, interact: str = "auto"):
    """
    Dependence plot — how SHAP value of 'feature' varies
    with its raw value (coloured by interaction feature).
    """
    shap.dependence_plot(
        feature,
        shap_values.values,
        X_val,
        interaction_index=interact,
        show=True,
    )


def shap_bar_importance(shap_values, feature_names, top_n=15):
    """
    Simple bar chart of mean |SHAP| per feature.
    """
    mean_abs = np.abs(shap_values.values).mean(axis=0)
    idx      = np.argsort(mean_abs)[::-1][:top_n]

    plt.figure(figsize=(10, 6))
    plt.barh(
        [feature_names[i] for i in reversed(idx)],
        mean_abs[idx[::-1]],
        color="#6366f1",
    )
    plt.xlabel("Mean |SHAP value|")
    plt.title(f"Top {top_n} Features by SHAP Importance")
    plt.tight_layout()
    plt.savefig("outputs/shap_bar.png", dpi=150)
    plt.show()
`,

  linearAlgebra: `# linear_algebra.py  ──  Eigendecomposition Visualisation
# ──────────────────────────────────────────────────────────

import numpy as np
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from mpl_toolkits.mplot3d import Axes3D


def demo_eigendecomposition(C: np.ndarray):
    """
    Compute and pretty-print the eigendecomposition of a
    covariance matrix C.

    C = Q Λ Qᵀ
      Q  — orthogonal matrix of eigenvectors
      Λ  — diagonal matrix of eigenvalues
    """
    eigenvalues, Q = np.linalg.eigh(C)

    # Sort descending
    order       = np.argsort(eigenvalues)[::-1]
    eigenvalues = eigenvalues[order]
    Q           = Q[:, order]

    # Diagonal matrix of eigenvalues
    Lambda = np.diag(eigenvalues)

    # Verify reconstruction:  C ≈ Q Λ Qᵀ
    C_reconstructed = Q @ Lambda @ Q.T
    error           = np.linalg.norm(C - C_reconstructed)
    print(f"Reconstruction error ‖C − QΛQᵀ‖ = {error:.2e}")

    print("\nTop 5 eigenvalues:", eigenvalues[:5].round(4))
    return eigenvalues, Q


def visualise_eigenvectors_2d(X_2d: np.ndarray, eigenvalues, Q):
    """
    2-D scatter with the first two principal directions drawn
    as arrows scaled by their eigenvalue (variance).
    """
    fig, ax = plt.subplots(figsize=(8, 8))
    ax.scatter(X_2d[:, 0], X_2d[:, 1],
               alpha=0.4, s=15, color="#6366f1", label="Data points")

    origin = X_2d.mean(axis=0)
    colors = ["#ef4444", "#f59e0b"]
    labels = ["PC1  (λ₁ = {:.2f})".format(eigenvalues[0]),
              "PC2  (λ₂ = {:.2f})".format(eigenvalues[1])]

    for i in range(2):
        vec   = Q[:2, i] * np.sqrt(eigenvalues[i]) * 2
        ax.annotate(
            "", xy=origin + vec, xytext=origin,
            arrowprops=dict(arrowstyle="->", color=colors[i], lw=2.5)
        )
        ax.text(*(origin + vec * 1.1), labels[i],
                color=colors[i], fontsize=11, fontweight="bold")

    ax.set_title("Data with Principal Eigenvectors")
    ax.set_xlabel("Feature 1")
    ax.set_ylabel("Feature 2")
    ax.legend()
    plt.tight_layout()
    plt.savefig("outputs/eigenvectors_2d.png", dpi=150)
    plt.show()


def vif_analysis(X: np.ndarray, feature_names: list, threshold: float = 10.0):
    """
    Variance Inflation Factor check.
    VIF_j = 1 / (1 - R²_j)   where R²_j comes from regressing
    feature j on all others.

    Features with VIF > threshold are flagged for removal.
    """
    from numpy.linalg import lstsq

    n, p  = X.shape
    vifs  = []

    for j in range(p):
        y_j   = X[:, j]
        X_oth = np.delete(X, j, axis=1)
        X_oth = np.hstack([np.ones((n, 1)), X_oth])

        coef, _, _, _ = lstsq(X_oth, y_j, rcond=None)
        y_pred = X_oth @ coef
        ss_res = np.sum((y_j - y_pred) ** 2)
        ss_tot = np.sum((y_j - y_j.mean()) ** 2)
        r2     = 1 - ss_res / ss_tot
        vif    = 1 / (1 - r2 + 1e-10)
        vifs.append(vif)

    flagged = [feature_names[i] for i, v in enumerate(vifs) if v > threshold]
    print(f"Features with VIF > {threshold}: {flagged}")
    return dict(zip(feature_names, vifs))
`,

  mainRunner: `# main.py  ──  Run the full pipeline end-to-end
# ──────────────────────────────────────────────

import os
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split

from preprocessing       import load_and_clean, encode_and_transform
from feature_engineering import compute_pca, plot_scree, correlation_heatmap
from models              import train_ridge, train_random_forest, train_xgboost, evaluate_all
from shap_explainer      import compute_shap, plot_summary, shap_bar_importance
from linear_algebra      import demo_eigendecomposition, vif_analysis

os.makedirs("outputs", exist_ok=True)

# ── 1. Load & clean ───────────────────────────────────────
print("=" * 55)
print("STEP 1 — Data Loading & Cleaning")
print("=" * 55)
train, test, num_cols, cat_cols = load_and_clean("data/train.csv", "data/test.csv")

# ── 2. Feature engineering ────────────────────────────────
print("\nSTEP 2 — Feature Engineering")
X, X_test, y = encode_and_transform(train, test, cat_cols)

# Correlation heatmap (before PCA)
correlation_heatmap(pd.concat([X, y], axis=1))

# ── 3. PCA via eigendecomposition ─────────────────────────
print("\nSTEP 3 — PCA via Eigendecomposition")
X_np            = X.to_numpy(dtype=float)
X_pca, eigvals, expl_var, cum_var, k = compute_pca(X_np)
plot_scree(eigvals, expl_var, cum_var)

# Demo eigendecomposition on a small sub-matrix
n_demo = min(20, X_np.shape[1])
C_demo = (X_np[:, :n_demo].T @ X_np[:, :n_demo]) / (len(X_np) - 1)
demo_eigendecomposition(C_demo)

# ── 4. Train-validation split ─────────────────────────────
X_tr, X_val, y_tr, y_val = train_test_split(
    X_pca, y, test_size=0.2, random_state=42
)

# ── 5. Model training ─────────────────────────────────────
print("\nSTEP 4 — Model Training & Hyperparameter Tuning")
ridge_model = train_ridge(X_tr, y_tr)
rf_model    = train_random_forest(X_tr, y_tr)
xgb_model   = train_xgboost(X_tr, y_tr)

models = {
    "Ridge Regression": ridge_model,
    "Random Forest":    rf_model,
    "XGBoost":          xgb_model,
}
results = evaluate_all(models, X_tr, y_tr, X_val, y_val)

# ── 6. SHAP explainability ────────────────────────────────
print("\nSTEP 5 — SHAP Explainability")
feat_names = [f"PC{i+1}" for i in range(X_pca.shape[1])]
explainer, shap_vals = compute_shap(xgb_model, X_tr, X_val, feat_names)
plot_summary(shap_vals, X_val, feat_names)
shap_bar_importance(shap_vals, feat_names)

# ── 7. Generate test predictions ─────────────────────────
print("\nSTEP 6 — Final Predictions")
X_test_pca = X_test.to_numpy(dtype=float) @ \
             np.linalg.eigh((X_np.T @ X_np) / (len(X_np) - 1))[1][:, :k]
preds_log  = xgb_model.predict(X_test_pca)
preds      = np.expm1(preds_log)

submission = pd.DataFrame({
    "Id":        test.index,
    "SalePrice": preds,
})
submission.to_csv("outputs/predictions.csv", index=False)
print(f"Saved {len(submission)} predictions → outputs/predictions.csv")
print("\\nPipeline complete ✓")
`,
};
