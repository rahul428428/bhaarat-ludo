-- create_tables.sql

CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    phone_number VARCHAR(20) UNIQUE,
    wallet_balance INT DEFAULT 0,
    withdrawal_balance INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Transactions ( 
    id INT AUTO_INCREMENT PRIMARY KEY,
    upi_transaction_id VARCHAR(50) ,
    user_id INT,
    transaction_type ENUM('deposit', 'withdrawal'),
    amount DECIMAL(10,2),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
	status ENUM('pending','completed','cancelled') DEFAULT 'pending'
)

CREATE TABLE Referrals (
    referral_id INT AUTO_INCREMENT PRIMARY KEY,
    referrer_id INT,
    referee_id INT,
    referral_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (referrer_id) REFERENCES Users(user_id),
    FOREIGN KEY (referee_id) REFERENCES Users(user_id)
);

CREATE TABLE Challenges (
    challenge_id INT AUTO_INCREMENT PRIMARY KEY,
    creator_id INT,
    avatar VARCHAR(100),
    entry_fee INT,
    prize_money INT,
    status ENUM('active', 'completed') DEFAULT 'active',
    FOREIGN KEY (creator_id) REFERENCES Users(user_id)
);

CREATE TABLE GameSessions (
    session_id INT AUTO_INCREMENT PRIMARY KEY,
    challenge_id INT,
    creator_id INT,
    opponent_id INT,
    creator_username VARCHAR(255),
    opponent_username VARCHAR(255),
    creator_avatar VARCHAR(100),
    opponent_avatar VARCHAR(100),
    session_status ENUM('pending','completed', 'cancelled','dispute') DEFAULT 'pending',
    creator_status VARCHAR(50), -- win, lose, cancel
    opponent_status VARCHAR(50), -- win, lose, cancel
    creator_screenshot_path VARCHAR(255),
    opponent_screenshot_path VARCHAR(255),
    creator_cancel_reason TEXT,
    opponent_cancel_reason TEXT,
    match_disputed BOOLEAN DEFAULT FALSE,
    room_code VARCHAR(100),
    winner_id INT,
    cancelled_by INT,
    fee INT, -- Representing fee as an integer
    prize INT, -- Representing prize as an integer
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    creatorTime TIMESTAMP NULL DEFAULT NULL,
    opponentTime TIMESTAMP NULL DEFAULT NULL,
    FOREIGN KEY (challenge_id) REFERENCES Challenges(challenge_id),
    FOREIGN KEY (creator_id) REFERENCES Users(user_id),
    FOREIGN KEY (opponent_id) REFERENCES Users(user_id),
    FOREIGN KEY (winner_id) REFERENCES Users(user_id),
    FOREIGN KEY (cancelled_by) REFERENCES Users(user_id)
);


ALTER TABLE Users
ADD COLUMN name VARCHAR(100),
ADD COLUMN address VARCHAR(255),
ADD COLUMN avatar VARCHAR(100),
ADD COLUMN aadhar BIGINT(12),
ADD COLUMN is_Verified BOOLEAN DEFAULT FALSE,
ADD COLUMN upi_id VARCHAR(50)
ADD COLUMN tokenVersion INT,
ADD COLUMN isOnline BOOLEAN default false;


ALTER TABLE Challenges
ADD COLUMN creator_username VARCHAR(100);


ALTER TABLE Users
ADD COLUMN secret_key VARCHAR(255) NOT NULL,
ADD COLUMN status ENUM('pending', 'active') DEFAULT 'pending';

ALTER TABLE Users
ADD COLUMN username VARCHAR(255) NOT NULL;

ALTER TABLE Users
ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user';

CREATE TABLE ChallengeRequest (
    id INT PRIMARY KEY AUTO_INCREMENT,
    challenge_id INT NOT NULL,
    requesting_user_id INT NOT NULL,
    requesting_username VARCHAR(255),
    status ENUM('pending', 'accepted', 'rejected') NOT NULL DEFAULT 'pending',
    FOREIGN KEY (challenge_id) REFERENCES Challenges(challenge_id),
    FOREIGN KEY (requesting_user_id) REFERENCES Users(user_id)
);

-- not Required

-- DELIMITER //  --calculates the time difference in minutes between the old created_at value and the new updated_at
-- CREATE TRIGGER update_time_difference
-- BEFORE UPDATE ON GameSessions
-- FOR EACH ROW
-- BEGIN
--     SET NEW.time_difference_minutes = TIMESTAMPDIFF(MINUTE, OLD.created_at, NEW.updated_at);
-- END;
-- //
-- DELIMITER ;


CREATE TABLE UserSessions (
    user_id INT PRIMARY KEY NOT NULL,
    active_challenge_id INT,
    is_accepted BOOLEAN DEFAULT NULL,
    is_running BOOLEAN DEFAULT NULL,
    is_running BOOLEAN DEFAULT FALSE,
    mychallenge JSON DEFAULT NULL ,
    myopponent JSON DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);



DELIMITER //
CREATE TRIGGER after_user_insert
AFTER INSERT ON Users
FOR EACH ROW
BEGIN
    INSERT INTO UserSessions (user_id, active_challenge_id)
    VALUES (NEW.user_id, NULL);
END;
//
DELIMITER ;



CREATE TABLE payment_responses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    data JSON,
    status VARCHAR(20),
    msg VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50),
    client_txn_id VARCHAR(50) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    p_info VARCHAR(255) NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    customer_mobile VARCHAR(15) NOT NULL,
    redirect_url VARCHAR(255) NOT NULL,
    udf1 VARCHAR(25),
    udf2 VARCHAR(25),
    udf3 VARCHAR(25),
    status ENUM('pending','completed','failure') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE webhooks (
    id INT  PRIMARY KEY,
    client_txn_id VARCHAR(50),
    amount DECIMAL(10, 2),
    createdAt TIMESTAMP,
    customer_email VARCHAR(100),
    customer_mobile VARCHAR(15),
    customer_name VARCHAR(100),
    customer_vpa VARCHAR(100),
    p_info VARCHAR(255),
    redirect_url VARCHAR(255),
    remark VARCHAR(255),
    status VARCHAR(20),          -- success/failure
    txnAt DATE,                  -- (date of transaction YYYY-MM-DD)
    udf1 VARCHAR(25),
    udf2 VARCHAR(25),
    udf3 VARCHAR(25),
    upi_txn_id VARCHAR(50)
);

DELIMITER //
CREATE TRIGGER update_creator_time
BEFORE UPDATE ON GameSessions
FOR EACH ROW
BEGIN
    -- Only update creatorTime if the creator_status is changing
    IF (OLD.creator_status IS NULL AND NEW.creator_status IS NOT NULL) 
        OR (OLD.creator_status IS NOT NULL AND NEW.creator_status IS NULL)
        OR (OLD.creator_status <> NEW.creator_status) THEN
        SET NEW.creatorTime = CURRENT_TIMESTAMP;
    END IF;
END; //
DELIMITER ;

DELIMITER //
CREATE TRIGGER update_opponent_time
BEFORE UPDATE ON GameSessions
FOR EACH ROW
BEGIN
    -- Only update opponentTime if the opponent_status is changing
    IF (OLD.opponent_status IS NULL AND NEW.opponent_status IS NOT NULL) 
        OR (OLD.opponent_status IS NOT NULL AND NEW.opponent_status IS NULL)
        OR (OLD.opponent_status <> NEW.opponent_status) THEN
        SET NEW.opponentTime = CURRENT_TIMESTAMP;
    END IF;
END; //
DELIMITER ;



DELIMITER //

CREATE TRIGGER update_session_status_to_dispute
BEFORE UPDATE ON GameSessions
FOR EACH ROW
BEGIN
    -- Check if only one of the creator_status or opponent_status is updated and the other is empty
    IF (NEW.creator_status IS NOT NULL AND NEW.creator_status <> '' AND (NEW.opponent_status IS NULL OR NEW.opponent_status = ''))
    OR (NEW.opponent_status IS NOT NULL AND NEW.opponent_status <> '' AND (NEW.creator_status IS NULL OR NEW.creator_status = '')) THEN
        -- Update the session_status to 'dispute'
        SET NEW.session_status = 'dispute';
    END IF;
END; //

DELIMITER ;



CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    phone_number VARCHAR(20) UNIQUE,
    wallet_balance INT DEFAULT 0,
    withdrawal_balance INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
    name VARCHAR(100),
    address VARCHAR(255),
    avatar VARCHAR(100),
    isOnline BOOLEAN default false;
);