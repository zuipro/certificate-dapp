// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Certificate {
    address public admin;

    struct Cert {
        string studentName;
        string course;
        uint256 dateIssued;
        bool exists;
    }

    mapping(string => Cert) public certificates;

    event CertificateIssued(string certId, string studentName, string course);

    constructor() {
        admin = msg.sender;
    }

    function issueCertificate(
        string memory certId,
        string memory studentName,
        string memory course
    ) public {
        require(msg.sender == admin, "Only admin can issue certificates");
        require(!certificates[certId].exists, "Certificate already exists");

        certificates[certId] = Cert(studentName, course, block.timestamp, true);

        emit CertificateIssued(certId, studentName, course);
    }

    function verifyCertificate(string memory certId)
        public
        view
        returns (string memory, string memory, uint256)
    {
        require(certificates[certId].exists, "Certificate not found");

        Cert memory c = certificates[certId];
        return (c.studentName, c.course, c.dateIssued);
    }
}