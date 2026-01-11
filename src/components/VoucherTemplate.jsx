import React from 'react';
import logoFull from '../assets/logo-transparent.png';
import qrCode from '../assets/qr-code.png';

// Simple Icons
const PhoneIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const MailIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
);

const InstagramIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);


const VoucherTemplate = ({ data }) => {
    return (
        <div className="voucher-container" style={styles.container}>
            {/* Header Row (Title + Logo) */}
            <div style={styles.headerRow}>
                <div style={styles.titleSection}>
                    <h1 style={styles.mainTitle}>Booking Confirmation Voucher</h1>
                    <p style={styles.subTitle}>Your Stay Awaits</p>
                </div>
                <img src={logoFull} alt="Staycana Logo" style={styles.logo} />
            </div>

            {/* Booking Details */}
            <div style={styles.sectionHeader}>BOOKING DETAILS</div>
            <div style={styles.grid}>
                <DetailRow label="Guest Name" value={data.guestName} />
                <DetailRow label="Phone Number" value={data.phoneNumber} />

                {/* Full width row for Address */}
                <div style={styles.fullWidthRow}>
                    <span style={styles.label}>Address</span>
                    <span style={styles.addressValue}>
                        {data.address || '-'}
                    </span>
                </div>

                <DetailRow label="Property Name" value={data.propertyName} />
                <DetailRow label="Number of Pax" value={data.pax} />
                <DetailRow label="Plan Type" value={data.planType} />

                <div style={styles.row}>
                    <span style={styles.label}>Check-in Date & Time</span>
                    <span style={styles.value}>{formatDate(data.checkIn)}</span>
                </div>

                <div style={styles.row}>
                    <span style={styles.label}>Check-out Date & Time</span>
                    <span style={styles.value}>{formatDate(data.checkOut)}</span>
                </div>

                <DetailRow label="Total Amount" value={data.totalAmount} />
                <DetailRow label="Advance Amount" value={data.advanceAmount} />
                <DetailRow label="Balance Amount" value={data.balanceAmount} />
            </div>

            {/* Footer Note */}
            <div style={styles.footerNoteContainer}>
                <div style={styles.footerNote}>
                    Please present this voucher along with valid ID proof at the time of check-in
                </div>
                <div style={styles.separatorLine}></div>
            </div>

            {/* Terms & Conditions */}
            <div style={styles.termsContainer}>
                <h3 style={styles.termHeader}>TERMS & CONDITIONS</h3>

                <div style={styles.termBlock}>
                    <h4 style={styles.termSubHeader}>Child Occupancy Policy</h4>
                    <ul style={styles.list}>
                        <li>Children below 5 years stay free of cost.</li>
                        <li>Children between 5 to 10 years will be considered as additional persons and charged accordingly.</li>
                        <li>All guests above 10 years will be treated as adults for booking and tariff purposes.</li>
                    </ul>
                </div>

                <div style={styles.termBlock}>
                    <h4 style={styles.termSubHeader}>Guest Identification</h4>
                    <ul style={styles.list}>
                        <li>Valid original ID proof is mandatory at the time of check-in as per government regulations.</li>
                        <li>Accepted documents: Passport (mandatory for foreign nationals), Aadhaar Card, Driving License, Voter ID.</li>
                        <li>PAN Card is not accepted for check-in purposes.</li>
                    </ul>
                </div>

                <div style={styles.termBlock}>
                    <h4 style={styles.termSubHeader}>Cancellation Policy</h4>
                    <ul style={styles.list}>
                        <li>Advance amount paid is strictly non-refundable in case of cancellation.</li>
                        <li>If full payment is made, refund (if applicable) will be processed based on seasonal policies and property-specific rules.</li>
                        <li>Refund eligibility and timelines may vary depending on peak and off-peak seasons.</li>
                    </ul>
                </div>
            </div>

            {/* Contact & QR Section */}
            <div style={styles.contactSection}>
                <div style={styles.contactInfo}>
                    <div style={styles.contactItem}><PhoneIcon /> +91 8590087687</div>
                    <div style={styles.contactItem}><MailIcon /> staycanabookings@gmail.com</div>
                    <div style={styles.contactItem}><InstagramIcon /> staycana</div>
                </div>
                <div style={styles.qrContainer}>
                    <img src={qrCode} alt="Scan Me" style={styles.qrCode} />
                </div>
            </div>
        </div>
    );
};

const DetailRow = ({ label, value }) => (
    <div style={styles.row}>
        <span style={styles.label}>{label}</span>
        <span style={styles.value}>{value || '-'}</span>
    </div>
);

const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
        const d = new Date(dateStr);
        // dd/mm/yy
        const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' });
        // hh:mm am/pm
        const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        return `${date} ${time}`;
    } catch (e) {
        return dateStr;
    }
};

const styles = {
    container: {
        width: '100%',
        maxWidth: '210mm',
        minHeight: '100%',
        padding: '40px 50px',
        backgroundColor: '#121212',
        color: '#ffffff',
        fontFamily: 'Inter, system-ui, sans-serif',
        position: 'relative',
        boxSizing: 'border-box',
        margin: '0 auto',
        printColorAdjust: 'exact',
        WebkitPrintColorAdjust: 'exact',
    },
    headerRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center', /* Align vertical center */
        marginBottom: '40px',
        borderBottom: '1px solid #333',
        paddingBottom: '25px',
    },
    titleSection: {
        textAlign: 'left',
        flex: 1, /* Take available space */
    },
    logo: {
        height: '90px', /* Smaller logo */
        width: 'auto',
        objectFit: 'contain',
        marginLeft: '20px',
    },
    mainTitle: {
        color: '#e2c070',
        fontSize: '28px',
        margin: '0',
        marginBottom: '5px', /* Closer to subtitle */
        textTransform: 'uppercase',
        fontWeight: '700',
        letterSpacing: '1px',
        printColorAdjust: 'exact',
        WebkitPrintColorAdjust: 'exact',
    },
    subTitle: {
        color: '#cccccc',
        fontSize: '18px',
        margin: '0',
    },
    sectionHeader: {
        color: '#e2c070',
        fontSize: '16px',
        fontWeight: 'bold',
        marginBottom: '20px',
        textTransform: 'uppercase',
        borderBottom: '2px solid #e2c070',
        display: 'inline-block',
        paddingBottom: '4px',
        marginTop: '10px',
        letterSpacing: '1px',
        printColorAdjust: 'exact',
        WebkitPrintColorAdjust: 'exact',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '25px 60px',
        marginBottom: '50px',
    },
    row: {
        display: 'flex',
        flexDirection: 'column',
        breakInside: 'avoid',
    },
    fullWidthRow: {
        gridColumn: '1 / -1',
        display: 'flex',
        flexDirection: 'column',
        breakInside: 'avoid',
    },
    label: {
        color: '#aaaaaa',
        fontSize: '12px',
        marginBottom: '6px',
        fontWeight: '500',
    },
    value: {
        color: '#ffffff',
        fontSize: '15px',
        borderBottom: '1px solid #333',
        paddingBottom: '4px',
        minHeight: '24px',
        wordWrap: 'break-word',
        whiteSpace: 'pre-wrap',
    },
    addressValue: {
        color: '#ffffff',
        fontSize: '15px',
        borderBottom: '1px solid #333',
        paddingBottom: '4px',
        minHeight: '24px',
        wordWrap: 'break-word',
        whiteSpace: 'pre-wrap',
        width: '100%',
    },
    footerNoteContainer: {
        marginTop: '20px',
        marginBottom: '20px',
        breakInside: 'avoid',
    },
    footerNote: {
        textAlign: 'center',
        color: '#e2c070',
        marginBottom: '20px',
        fontStyle: 'italic',
        fontSize: '13px',
        fontWeight: '500',
        printColorAdjust: 'exact',
        WebkitPrintColorAdjust: 'exact',
    },
    separatorLine: {
        width: '100%',
        height: '1px',
        backgroundColor: '#333333',
        margin: '0 auto',
    },
    termsContainer: {
        marginTop: '150px',
        marginBottom: '60px',
        fontSize: '11px',
        color: '#bbbbbb',
        lineHeight: '1.6',
        pageBreakBefore: 'always',
        breakBefore: 'page',
    },
    termHeader: {
        color: '#e2c070',
        marginBottom: '15px',
        fontSize: '16px',
        fontWeight: '700',
        printColorAdjust: 'exact',
        WebkitPrintColorAdjust: 'exact',
    },
    termSubHeader: {
        color: '#ffffff',
        marginBottom: '8px',
        marginTop: '15px',
        fontSize: '13px',
        fontWeight: '600',
    },
    termBlock: {
        marginBottom: '15px',
        breakInside: 'avoid',
    },
    list: {
        margin: '0',
        paddingLeft: '25px',
    },
    contactSection: {
        borderTop: '1px solid #333',
        paddingTop: '30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        breakInside: 'avoid',
        marginTop: 'auto', // Push to bottom if container has height
    },
    contactInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        fontSize: '13px',
        color: '#fff',
    },
    contactItem: {
        display: 'flex',
        alignItems: 'center',
    },
    qrContainer: {
        marginLeft: '20px',
    },
    qrCode: {
        width: '100px',
        height: '100px',
        backgroundColor: '#fff', // QR usually works best on white, but if it's transparent white-on-black, we might need adjustments. Assuming standard QR.
        borderRadius: '4px',
    }
};

export default VoucherTemplate;
