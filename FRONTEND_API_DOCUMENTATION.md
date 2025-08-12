# Lottery Management System - REST API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All admin endpoints require JWT Bearer token authentication.

### Headers
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

---

## 🔐 Authentication Endpoints

### POST /auth/login
**Description:** Admin login
**Public:** Yes
**Body:**
```json
{
  "username": "string",
  "password": "string"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "string",
    "refreshToken": "string",
    "admin": {
      "id": 1,
      "username": "string",
      "email": "string",
      "role": "ADMIN|SUPER_ADMIN",
      "lastLogin": "2024-01-01T00:00:00.000Z"
    },
    "expiresIn": 3600
  }
}
```

### POST /auth/refresh
**Description:** Refresh access token
**Public:** Yes
**Body:**
```json
{
  "refreshToken": "string"
}
```

### POST /auth/logout
**Description:** Admin logout
**Auth:** Required
**Body:** None

### GET /auth/profile
**Description:** Get admin profile
**Auth:** Required

---

## 👥 Admin Management Endpoints

### POST /admin
**Description:** Create new admin (SUPER_ADMIN only)
**Auth:** Required
**Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "role": "ADMIN|SUPER_ADMIN"
}
```

### GET /admin
**Description:** Get all admins with pagination
**Auth:** Required
**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10, max: 100)
- `search` (string): Search by username or email
- `role` (string): Filter by role
- `isActive` (boolean): Filter by active status
- `sortBy` (string): Sort field
- `sortOrder` (string): asc|desc

### GET /admin/statistics
**Description:** Get admin statistics
**Auth:** Required

### GET /admin/search
**Description:** Search admins
**Auth:** Required
**Query Parameters:**
- `q` (string): Search query
- `limit` (number): Max results

### GET /admin/profile
**Description:** Get own profile
**Auth:** Required

### PUT /admin/profile
**Description:** Update own profile
**Auth:** Required

### GET /admin/:id
**Description:** Get admin by ID
**Auth:** Required

### PUT /admin/:id
**Description:** Update admin (SUPER_ADMIN only)
**Auth:** Required

### DELETE /admin/:id
**Description:** Delete admin (SUPER_ADMIN only)
**Auth:** Required

### PUT /admin/:id/deactivate
**Description:** Deactivate admin (SUPER_ADMIN only)
**Auth:** Required

### PUT /admin/:id/reactivate
**Description:** Reactivate admin (SUPER_ADMIN only)
**Auth:** Required

---

## 🎫 Coupon Management Endpoints

### POST /coupons/generate
**Description:** Generate coupon codes
**Auth:** Required
**Body:**
```json
{
  "count": 100,
  "batchName": "string",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "codeLength": 10,
  "prefix": "ABC"
}
```

### GET /coupons
**Description:** Get all coupons with pagination
**Auth:** Required
**Query Parameters:**
- `page`, `limit`, `search`, `status`, `batchId`, `createdBy`, `sortBy`, `sortOrder`

### GET /coupons/statistics
**Description:** Get coupon statistics
**Auth:** Required

### GET /coupons/batches
**Description:** Get batch statistics
**Auth:** Required

### GET /coupons/batches/:batchId
**Description:** Get specific batch statistics
**Auth:** Required

### PUT /coupons/batches/:batchId/deactivate
**Description:** Deactivate entire batch
**Auth:** Required

### POST /coupons/expire
**Description:** Expire expired coupons
**Auth:** Required

### GET /coupons/:id
**Description:** Get coupon by ID
**Auth:** Required

### PUT /coupons/:id/deactivate
**Description:** Deactivate specific coupon
**Auth:** Required

### DELETE /coupons/:id
**Description:** Delete coupon
**Auth:** Required

### POST /coupons/export
**Description:** Export coupons
**Auth:** Required
**Body:**
```json
{
  "format": "csv|pdf",
  "status": "ACTIVE|REDEEMED|EXPIRED|DEACTIVATED",
  "batchId": "string",
  "createdFrom": "2024-01-01",
  "createdTo": "2024-12-31",
  "includeBatchInfo": true
}
```

### POST /coupons/validate
**Description:** Validate coupon code
**Public:** Yes
**Body:**
```json
{
  "couponCode": "string"
}
```

### GET /coupons/code/:couponCode
**Description:** Get coupon by code
**Auth:** Required

---

## 📝 Submission Management Endpoints

### POST /submissions/validate-coupon
**Description:** Validate coupon for submission
**Public:** Yes
**Body:**
```json
{
  "couponCode": "string"
}
```

### POST /submissions
**Description:** Submit user form
**Public:** Yes
**Body:**
```json
{
  "couponCode": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": "string",
  "productExperience": "string",
  "selectedRewardId": 1
}
```

### GET /submissions
**Description:** Get all submissions
**Auth:** Required
**Query Parameters:**
- `page`, `limit`, `search`, `hasReward`, `sortBy`, `sortOrder`

### GET /submissions/statistics
**Description:** Get submission statistics
**Auth:** Required

### GET /submissions/without-rewards
**Description:** Get submissions without rewards
**Auth:** Required

### GET /submissions/:id
**Description:** Get submission by ID
**Auth:** Required

### POST /submissions/assign-reward
**Description:** Assign reward to submission
**Auth:** Required
**Body:**
```json
{
  "submissionId": 1,
  "rewardAccountId": 1,
  "notes": "string"
}
```

### POST /submissions/bulk-assign-rewards
**Description:** Bulk assign rewards
**Auth:** Required
**Body:**
```json
{
  "submissionIds": [1, 2, 3],
  "rewardAccountIds": [1, 2, 3],
  "notes": "string"
}
```

### DELETE /submissions/:id/reward
**Description:** Remove reward assignment
**Auth:** Required

### DELETE /submissions/:id
**Description:** Delete submission
**Auth:** Required

### GET /submissions/search/email
**Description:** Search submissions by email
**Auth:** Required
**Query Parameters:**
- `email` (string): Email to search
- `limit` (number): Max results

---

## 🎁 Reward Account Management Endpoints

### POST /admin/reward-accounts
**Description:** Create reward account
**Auth:** Required
**Body:**
```json
{
  "serviceName": "Netflix",
  "accountType": "STREAMING_SERVICE",
  "category": "STREAMING_SERVICE",
  "credentials": {
    "username": "string",
    "password": "string",
    "email": "string"
  },
  "description": "string",
  "value": 15.99,
  "expiresAt": "2024-12-31T23:59:59.000Z"
}
```

### GET /admin/reward-accounts
**Description:** Get all reward accounts
**Auth:** Required
**Query Parameters:**
- `page`, `limit`, `search`, `category`, `status`, `assignedToUserId`, `createdBy`, `sortBy`, `sortOrder`

### GET /admin/reward-accounts/inventory/stats
**Description:** Get inventory statistics
**Auth:** Required

### GET /admin/reward-accounts/distribution/analytics
**Description:** Get distribution analytics
**Auth:** Required

### GET /admin/reward-accounts/available
**Description:** Get available reward accounts
**Auth:** Required
**Query Parameters:**
- `category` (string): Filter by category

### GET /admin/reward-accounts/:id
**Description:** Get reward account by ID
**Auth:** Required

### GET /admin/reward-accounts/:id/credentials
**Description:** Get reward account with credentials
**Auth:** Required

### PUT /admin/reward-accounts/:id
**Description:** Update reward account
**Auth:** Required

### DELETE /admin/reward-accounts/:id
**Description:** Delete reward account
**Auth:** Required

### POST /admin/reward-accounts/assign
**Description:** Assign reward to user
**Auth:** Required
**Body:**
```json
{
  "rewardAccountId": 1,
  "submissionId": 1,
  "notes": "string"
}
```

### POST /admin/reward-accounts/validate-assignment
**Description:** Validate reward assignment
**Auth:** Required

### PUT /admin/reward-accounts/:id/unassign
**Description:** Unassign reward from user
**Auth:** Required

---

## 📊 Data Management & Analytics Endpoints

### GET /data-management/submissions/search
**Description:** Advanced submission search
**Auth:** Required
**Query Parameters:**
- `query`, `dateFrom`, `dateTo`, `hasReward`, `couponBatchId`, `rewardCategory`, `page`, `limit`, `sortBy`, `sortOrder`

### GET /data-management/submissions/filter
**Description:** Filter submissions by criteria
**Auth:** Required
**Query Parameters:**
- `filter`: pending-rewards|recent|high-value|expired-coupons
- `limit` (number): Max results

### POST /data-management/export/submissions
**Description:** Export submissions
**Auth:** Required
**Body:**
```json
{
  "format": "CSV|EXCEL|PDF",
  "filters": {
    "dateFrom": "2024-01-01",
    "dateTo": "2024-12-31",
    "hasReward": true,
    "couponBatchId": "string",
    "rewardCategory": "string"
  },
  "includeMetadata": true
}
```

### POST /data-management/export/coupons
**Description:** Export coupons
**Auth:** Required

### GET /data-management/export/templates
**Description:** Get export templates
**Auth:** Required

### GET /data-management/analytics/summary
**Description:** Get analytics summary
**Auth:** Required

### GET /data-management/analytics/conversion-rates
**Description:** Get conversion rates
**Auth:** Required

### GET /data-management/analytics/performance
**Description:** Get performance metrics
**Auth:** Required
**Query Parameters:**
- `days` (number): Analysis period

### GET /data-management/analytics/campaigns
**Description:** Get campaign analytics
**Auth:** Required
**Query Parameters:**
- `batchId` (string): Specific batch
- `limit` (number): Max campaigns

### GET /data-management/analytics/reward-distribution
**Description:** Get reward distribution analytics
**Auth:** Required
**Query Parameters:**
- `category`, `dateFrom`, `dateTo`

### GET /data-management/analytics/reward-inventory
**Description:** Get reward inventory analytics
**Auth:** Required

### GET /data-management/analytics/reward-trends
**Description:** Get reward trends
**Auth:** Required
**Query Parameters:**
- `period`: 7d|30d|90d|1y

---

## 📤 Export Endpoints

### POST /admin/export/submissions
**Description:** Export submissions
**Auth:** Required

### POST /admin/export/coupons
**Description:** Export coupons
**Auth:** Required

---

## 📋 Common Response Format

### Success Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation completed successfully",
  "data": { /* response data */ },
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "traceId": "trace-123",
    "version": "1.0.0"
  },
  "links": {
    "self": "/api/endpoint",
    "related": "/api/related-endpoint"
  },
  "pagination": { /* if applicable */
    "currentPage": 1,
    "totalPages": 10,
    "totalItems": 100,
    "itemsPerPage": 10,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": [ /* validation errors if applicable */ ],
    "hint": "Helpful suggestion"
  },
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "traceId": "trace-123",
    "version": "1.0.0"
  },
  "links": {
    "self": "/api/endpoint",
    "documentation": "/api/docs"
  }
}
```

---

## 🔒 Admin Roles

- **SUPER_ADMIN**: Full access to all endpoints including admin management
- **ADMIN**: Access to coupon, submission, and reward management (cannot manage other admins)

---

## 📝 Notes

1. All timestamps are in ISO 8601 format
2. Pagination uses 1-based indexing
3. File exports return base64 encoded data
4. Rate limiting may apply to public endpoints
5. All admin endpoints require valid JWT token
6. CORS is configured for frontend domains