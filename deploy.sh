#!/bin/bash

# EnglishTrain - Cloudflare Pages 部署脚本
# 用法: ./deploy.sh
# 首次使用需设置环境变量，见下方说明

set -e

# ============ 配置 ============
PROJECT_NAME="englishtrain"
ACCOUNT_ID="cb718801b1717a5fe327f24a5fa1a3b0"
BRANCH="main"
DIST_DIR="dist"

# ============ 加载 .env ============
if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
fi

# ============ 检查 Token ============
if [ -z "$CLOUDFLARE_API_TOKEN" ]; then
  echo "❌ 未设置 CLOUDFLARE_API_TOKEN"
  echo ""
  echo "请在 .env 文件中设置："
  echo "  CLOUDFLARE_API_TOKEN=你的token"
  echo ""
  echo "获取 Token: https://dash.cloudflare.com/profile/api-tokens"
  echo "所需权限: Account > Cloudflare Pages > Edit"
  exit 1
fi

# ============ 构建 ============
echo "📦 构建中..."
npm run build

if [ ! -d "$DIST_DIR" ]; then
  echo "❌ 构建失败，未找到 $DIST_DIR 目录"
  exit 1
fi

echo "✅ 构建完成"

# ============ 部署 ============
echo "🚀 部署到 Cloudflare Pages..."
CLOUDFLARE_ACCOUNT_ID=$ACCOUNT_ID npx wrangler pages deploy $DIST_DIR \
  --project-name $PROJECT_NAME \
  --branch $BRANCH

echo ""
echo "✅ 部署完成！"
echo "🌐 访问地址: https://${PROJECT_NAME}.pages.dev"
