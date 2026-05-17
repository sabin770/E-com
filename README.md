# 🛍️ Ezyora API — Enhanced E-Commerce Backend

A production-ready e-commerce REST API built with Node.js, Express, and MongoDB.



## 📁 Project Structure

```
ezyora/
├── index.js                          # Entry point
├── package.json
├── .env.example
└── src/
    ├── config/
    │   ├── config.js                 # Environment variables
    │   ├── constants.js              # Enums and constants
    │   ├── express.config.js         # Express app setup
    │   ├── mongo.config.js           # MongoDB connection
    │   └── router.config.js          # Main router
    ├── middlewares/
    │   ├── auth.middleware.js        # JWT auth guard
    │   ├── error-handling.middleware.js
    │   ├── filehandling.middleware.js # Multer upload
    │   └── validator.middleware.js   # Joi validation
    ├── services/
    │   ├── cloudinary.service.js     # Image upload
    │   └── mail.service.js           # Resend email
    ├── utilities/
    │   └── helpers.js
    └── modules/
        ├── auth/                     # Register, login, activate, forgot/reset password
        ├── banner/                   # Homepage banners CRUD
        ├── brand/                    # Product brands CRUD
        ├── category/                 # Product categories CRUD
        ├── product/                  # Products CRUD + search
        ├── order-details/            # Shopping cart
        ├── order/                    # Orders + Khalti payment
        ├── review/                   # ⭐ NEW: Product reviews & ratings
        ├── wishlist/                 # ❤️ NEW: User wishlist
        ├── stats/                    # 📊 NEW: Admin dashboard stats
        └── users/                    # Admin user management
```


### 3. Run
```bash
# Development
npm run dev

# Production
npm start
```

## 🔌 API Reference

### Auth `/api/v1/auth`
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/register` | Register | ❌ |
| GET | `/activate/:token` | Activate account | ❌ |
| GET | `/resend-token/:token` | Resend activation | ❌ |
| POST | `/login` | Login | ❌ |
| POST | `/forget-request` | Forget password | ❌ |
| PATCH | `/reset-password` | Reset password | ❌ |
| GET | `/logout` | Logout | ✅ |
| GET | `/me` | Get profile | ✅ |
| PUT | `/me` | Update profile | ✅ |
| PATCH | `/change-password` | Change password | ✅ |

### Products `/api/v1/product`
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/` | List (filter/search/paginate) | ❌ |
| GET | `/slug/:slug` | Get by slug | ❌ |
| GET | `/:id` | Get by ID | ❌ |
| POST | `/` | Create | Admin/Seller |
| PUT | `/:id` | Update | Admin/Seller |
| DELETE | `/:id` | Delete | Admin |

### Cart `/api/v1/order-detail`
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/cart` | Get cart | Customer |
| POST | `/cart` | Add to cart | Customer |
| PUT | `/cart/:productId` | Update quantity | Customer |
| DELETE | `/cart/:productId` | Remove item | Customer |
| DELETE | `/cart` | Clear cart | Customer |

### Orders `/api/v1/order`
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/` | List orders | ✅ |
| POST | `/checkout` | Place order | Customer |
| GET | `/:code/request-khalti-payment` | Get Khalti URL | ❌ |
| POST | `/verify-khalti` | Verify payment | ❌ |
| GET | `/:id` | Get order | ✅ |
| PATCH | `/:id/status` | Update status | Admin |

### Reviews `/api/v1/review` ⭐ NEW
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/product/:productId` | Get product reviews | ❌ |
| GET | `/my` | My reviews | ✅ |
| POST | `/product/:productId` | Add review | Customer |
| PUT | `/:id` | Update review | ✅ |
| DELETE | `/:id` | Delete review | ✅ |
| PATCH | `/:id/helpful` | Mark helpful | ✅ |

### Wishlist `/api/v1/wishlist` ❤️ NEW
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/` | Get wishlist | ✅ |
| POST | `/:productId` | Toggle product | ✅ |
| DELETE | `/` | Clear wishlist | ✅ |

### Stats `/api/v1/stats` 📊 NEW
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/` | Dashboard stats | Admin |

### Banner, Brand, Category
Standard CRUD — GET (public), POST/PUT/DELETE (Admin only)

