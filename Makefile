.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1573 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1573 demo
grafico:
	./bin/ara1573 grafico > assets/grafico.svg
serve:
	./bin/ara1573 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1573 grafico > /tmp/ara1573-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1573-grafico-check.svg
	./bin/ara1573 demo > /dev/null
	./bin/ara1573 notebook exemplo/records.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
