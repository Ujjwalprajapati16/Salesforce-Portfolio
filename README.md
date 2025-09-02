# Portfolio Salesforce DX Project

Welcome to the Portfolio Salesforce DX project. This repository contains source code, configuration, and metadata for managing and deploying Salesforce customizations using Salesforce DX.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)
- [Resources](#resources)

## Overview

This project leverages Salesforce DX to streamline development, version control, and deployment of Salesforce solutions. It is designed for collaborative development and CI/CD workflows.

## Features

- Modular source-driven development
- Easy deployment to Salesforce orgs
- Version control integration
- Automated testing support

## Getting Started

To get started, ensure you have the following prerequisites:

- [Salesforce CLI](https://developer.salesforce.com/tools/sfdxcli)
- [Salesforce Extensions for VS Code](https://developer.salesforce.com/tools/vscode/)
- Access to a Salesforce Dev Hub

## Project Structure

```
├── force-app/           # Main source directory
├── sfdx-project.json    # Salesforce DX project configuration
├── README.md            # Project documentation
└── ...                  # Additional files and folders
```

## Setup & Installation

1. **Clone the repository:**
   ```sh
   git clone <repository-url>
   cd Portfolio
   ```

2. **Authenticate to your Dev Hub:**
   ```sh
   sfdx auth:web:login -d -a DevHub
   ```

3. **Create a scratch org:**
   ```sh
   sfdx force:org:create -s -f config/project-scratch-def.json -a PortfolioScratch
   ```

4. **Push source to the scratch org:**
   ```sh
   sfdx force:source:push
   ```

5. **Open the org:**
   ```sh
   sfdx force:org:open
   ```

## Usage

- Develop and test your Salesforce components in the `force-app` directory.
- Use Salesforce CLI commands to manage orgs, deploy changes, and run tests.
- Refer to the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm) for more details.

## Contributing

Contributions are welcome! Please submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the [MIT License](LICENSE).

## Resources

- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)
- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce Extensions Documentation](https://developer.salesforce.com/tools/vscode/)