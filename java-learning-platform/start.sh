#!/bin/bash

# Java学习平台 - 一键启动脚本

echo "=========================================="
echo "  Java学习平台 - 启动中..."
echo "=========================================="

# 进入项目目录
cd "$(dirname "$0")/java-learning-platform"

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "错误: 未检测到 Node.js，请先安装 Node.js"
    echo "下载地址: https://nodejs.org/"
    exit 1
fi

# 安装依赖
echo ""
echo "步骤 1/2: 安装项目依赖..."
if [ -d "node_modules" ]; then
    echo "依赖已存在，跳过安装"
else
    npm install
    if [ $? -ne 0 ]; then
        echo "错误: 依赖安装失败"
        exit 1
    fi
fi

# 启动项目
echo ""
echo "步骤 2/2: 启动开发服务器..."
echo ""
echo "启动成功后，访问: http://localhost:5173"
echo "按 Ctrl+C 可停止服务器"
echo ""
echo "=========================================="

npm run dev
