# Sample CI/CD Testing Project

![CI Status](https://github.com/Almichot-1/squat_assginment/workflows/Node.js%20CI/badge.svg?branch=assignment-3-ci-cd)

## 📋 Overview

This project demonstrates **Continuous Integration (CI)** using GitHub Actions with a simple calculator application. The CI pipeline automatically runs tests on every push and pull request to ensure code quality.

## 🚀 Features

- ✅ Simple calculator with 4 basic operations (add, subtract, multiply, divide)
- ✅ Comprehensive Jest unit tests (25+ test cases)
- ✅ GitHub Actions CI pipeline
- ✅ Code coverage reporting
- ✅ Multi-version Node.js testing (18.x, 20.x)
- ✅ Automated testing on every commit

## 📦 Project Structure

```
sample-ci-cd-testing/
├── .github/
│   └── workflows/
│       └── ci.yml           # GitHub Actions CI configuration
├── src/
│   └── calculator.js        # Calculator implementation
├── tests/
│   └── calculator.test.js   # Jest unit tests
├── package.json             # Project dependencies and scripts
└── README.md               # This file
```

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/Almichot-1/squat_assginment.git
cd sample-ci-cd-testing

# Install dependencies
npm install
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests with coverage
```bash
npm run test:coverage
```

### Run tests in watch mode
```bash
npm run test:watch
```

## 📊 Test Coverage

The project maintains high test coverage across all calculator functions:

- **add()** - Tests for positive, negative, zero, and decimal numbers
- **subtract()** - Tests for various subtraction scenarios
- **multiply()** - Tests including edge cases like multiplication by zero
- **divide()** - Tests including division by zero error handling

## 🔄 CI/CD Pipeline

The GitHub Actions workflow automatically:

1. **Checks out the code**
2. **Sets up Node.js** (versions 18.x and 20.x)
3. **Installs dependencies** with `npm ci`
4. **Runs all tests** with coverage reporting
5. **Uploads coverage** to Codecov (optional)

### Workflow Triggers

- Every **push** to the `assignment-3-ci-cd` branch
- Every **pull request** targeting the `assignment-3-ci-cd` branch

## ✅ CI Pipeline Status

You can view the CI pipeline status:
- In the **Actions** tab of the GitHub repository
- Via the badge at the top of this README
- In pull request checks

## 📈 Test Results

Current test statistics:
- **Total Tests:** 25
- **Test Suites:** 1
- **Coverage:** ~100% (all functions covered)

## 🎯 Learning Objectives

This project demonstrates:

1. **Unit Testing** - Writing comprehensive test cases with Jest
2. **CI/CD** - Automating testing with GitHub Actions
3. **Code Quality** - Maintaining test coverage
4. **Best Practices** - Organized project structure and documentation

## 🔧 Technologies Used

- **Node.js** - JavaScript runtime
- **Jest** - Testing framework
- **GitHub Actions** - CI/CD platform

## 📝 Assignment Context

This project is part of **Assignment 3: CI/CD Testing** for the Software Quality Assurance and Testing (SQAT) course. It demonstrates understanding of:

- Continuous Integration concepts
- Automated testing pipelines
- Test-driven development
- DevOps practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new features
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

MIT License - See LICENSE file for details

---

**Note:** This is an educational project for demonstrating CI/CD concepts.
