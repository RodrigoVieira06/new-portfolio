.DEFAULT_GOAL := help

.PHONY: help install dev build test lint format seo-check check

help:
	@echo "make install | dev | build | test | lint | format | seo-check | check"

install:
	pnpm install

dev:
	pnpm dev

build:
	pnpm build

test:
	pnpm test

lint:
	pnpm lint

format:
	pnpm format

seo-check:
	pnpm seo:check

check: lint test build seo-check
